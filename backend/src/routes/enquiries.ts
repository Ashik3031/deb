import { Router } from "express";
import { z } from "zod";
import { repository } from "../services/repository.js";

const router = Router();

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  mobile: z.string().trim().max(30).optional().default(""),
  topic: z.string().trim().min(2, "Please select an enquiry topic.").max(100),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2500),
  consent: z
    .boolean()
    .refine((v) => v === true, "Please confirm confidentiality acknowledgement."),
});

router.post("/", async (req, res, next) => {
  try {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Please check your enquiry fields.",
      });
      return;
    }

    const enquiry = await repository.createEnquiry(parsed.data);
    console.info(
      `[DebZero Enquiry -> hello@debzero.com] ${enquiry.id} | ${parsed.data.topic} | ${parsed.data.fullName} <${parsed.data.email}>`
    );
    res.status(201).json({
      ok: true,
      enquiryId: enquiry.id,
      recipient: "hello@debzero.com",
      message:
        "Thank you. Your confidential enquiry has been routed to hello@debzero.com and received by the DebZero UAE advisory team.",
    });
  } catch (err) {
    next(err);
  }
});

export default router;
