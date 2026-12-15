import { Router } from "express";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { repository } from "../services/repository.js";
import { toPublicUser } from "../models/User.js";
import {
  clearAuthCookie,
  requireAuth,
  setAuthCookie,
  signAuthToken,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

const router = Router();

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  mobile: z
    .string()
    .trim()
    .min(7, "Please enter a valid UAE or international mobile number.")
    .max(30),
  emirate: z.string().trim().min(2).max(50).optional().default("Dubai"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128),
});

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  mobile: z.string().trim().min(7).max(30).optional(),
  emirate: z.string().trim().min(2).max(50).optional(),
  communicationPreferences: z
    .object({
      emailUpdates: z.boolean().optional(),
      smsAlerts: z.boolean().optional(),
      whatsappAdvisory: z.boolean().optional(),
      monthlyInsights: z.boolean().optional(),
    })
    .optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters.")
    .max(128),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

const resetPasswordSchema = z.object({
  token: z.string().min(10, "Reset token is required."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters.")
    .max(128),
});

router.post("/register", async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid registration details.",
        issues: parsed.error.issues,
      });
      return;
    }

    const existing = await repository.findUserByEmail(parsed.data.email);
    if (existing) {
      res.status(409).json({
        error: "An account with this email already exists. Please sign in instead.",
      });
      return;
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const user = await repository.createUser({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      mobile: parsed.data.mobile,
      emirate: parsed.data.emirate,
      passwordHash,
    });

    await repository.createNotification({
      userId: user.id,
      title: "Welcome to DebZero",
      body: "Your confidential customer portal is ready. Submit an advisory request whenever you are ready to begin.",
      category: "account",
      read: false,
    });

    const token = signAuthToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
    setAuthCookie(res, token);

    res.status(201).json({
      user: toPublicUser(user),
      token,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid login details.",
      });
      return;
    }

    const user = await repository.findUserByEmail(parsed.data.email);
    if (!user) {
      res.status(401).json({ error: "Invalid email address or password." });
      return;
    }

    const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Invalid email address or password." });
      return;
    }

    const token = signAuthToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
    setAuthCookie(res, token);

    res.json({
      user: toPublicUser(user),
      token,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get("/me", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await repository.findUserById(req.user!.sub);
    if (!user) {
      clearAuthCookie(res);
      res.status(401).json({ error: "Account not found." });
      return;
    }
    res.json({ user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
});

router.patch("/profile", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid profile update.",
      });
      return;
    }

    const updated = await repository.updateUserProfile(req.user!.sub, parsed.data);
    if (!updated) {
      res.status(404).json({ error: "User not found." });
      return;
    }

    res.json({ user: toPublicUser(updated) });
  } catch (err) {
    next(err);
  }
});

router.patch("/password", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid password input.",
      });
      return;
    }

    const user = await repository.findUserById(req.user!.sub);
    if (!user) {
      res.status(404).json({ error: "User not found." });
      return;
    }

    const matches = await bcrypt.compare(
      parsed.data.currentPassword,
      user.passwordHash
    );
    if (!matches) {
      res.status(400).json({ error: "Current password is incorrect." });
      return;
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await repository.updateUserPassword(user.id, newHash);

    await repository.createNotification({
      userId: user.id,
      title: "Password updated",
      body: "Your DebZero account password was updated successfully.",
      category: "account",
      read: false,
    });

    res.json({ ok: true, message: "Password updated successfully." });
  } catch (err) {
    next(err);
  }
});

router.post("/forgot-password", async (req, res, next) => {
  try {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Please provide a valid email.",
      });
      return;
    }

    const user = await repository.findUserByEmail(parsed.data.email);
    let devResetToken: string | undefined;

    if (user) {
      const rawToken = crypto.randomBytes(24).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
      await repository.setResetToken(user.id, tokenHash, expiresAt);

      if (process.env.NODE_ENV !== "production") {
        devResetToken = rawToken;
      }
    }

    // Always return neutral confirmation to prevent account enumeration
    res.json({
      ok: true,
      message:
        "If an account exists for that email address, password reset instructions have been issued.",
      ...(devResetToken ? { devResetToken } : {}),
    });
  } catch (err) {
    next(err);
  }
});

router.post("/reset-password", async (req, res, next) => {
  try {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid reset request.",
      });
      return;
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(parsed.data.token.trim())
      .digest("hex");
    const user = await repository.findUserByResetTokenHash(tokenHash);
    if (!user) {
      res.status(400).json({
        error: "This reset token is invalid or has expired.",
      });
      return;
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await repository.updateUserPassword(user.id, newHash);

    res.json({ ok: true, message: "Password has been reset. You may now sign in." });
  } catch (err) {
    next(err);
  }
});

export default router;
