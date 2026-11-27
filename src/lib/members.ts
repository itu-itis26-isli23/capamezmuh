import { z } from "zod";
import { apiRequest } from "@/lib/api";

// Keep in sync with CONSENT_VERSION in public/api/_bootstrap.php.
export const CONSENT_VERSION = "2026-09-27";
export const CONSENT_VERSION_LABEL = "27 Eylül 2026";

// Client-side mirror of the rules enforced again in public/api/register.php.
const REQUIRED = "Bu alan zorunludur.";
const emptyToUndefined = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);
const intField = (min: number, max: number, message: string) =>
  z.preprocess(
    (v) => {
      const e = emptyToUndefined(v);
      if (e === undefined) return undefined;
      const s = String(e).trim();
      return /^\d+$/.test(s) ? Number(s) : NaN;
    },
    z
      .number({ required_error: REQUIRED, invalid_type_error: message })
      .int(message)
      .min(min, message)
      .max(max, message),
  );

export const memberSchema = z.object({
  full_name: z.preprocess(
    emptyToUndefined,
    z
      .string({ required_error: REQUIRED })
      .trim()
      .min(2, "Ad Soyad 2–100 karakter olmalı ve yalnızca harf içermelidir.")
      .max(100, "Ad Soyad 2–100 karakter olmalı ve yalnızca harf içermelidir.")
      .regex(
        /^[\p{L}][\p{L}\s'.-]*$/u,
        "Ad Soyad 2–100 karakter olmalı ve yalnızca harf içermelidir.",
      ),
  ),
  email: z.preprocess(
    emptyToUndefined,
    z
      .string({ required_error: REQUIRED })
      .trim()
      .max(255, "E-posta en fazla 255 karakter olabilir.")
      .email("Geçerli bir e-posta adresi girin (ör. ad@ornek.com)."),
  ),
  phone: z.preprocess(
    emptyToUndefined,
    z
      .string({ required_error: REQUIRED })
      .trim()
      .regex(/^[+0-9 ()-]+$/, "Geçerli bir telefon girin (ör. 0532 123 45 67).")
      .refine((v) => {
        const n = v.replace(/\D/g, "").length;
        return n >= 10 && n <= 15;
      }, "Geçerli bir telefon girin (ör. 0532 123 45 67)."),
  ),
  profession: z.preprocess(
    emptyToUndefined,
    z
      .string({ required_error: REQUIRED })
      .trim()
      .min(2, "Meslek veya sınıfınızı yazın (2–130 karakter).")
      .max(130, "Meslek veya sınıfınızı yazın (2–130 karakter)."),
  ),
  age: intField(10, 120, "Yaşınızı 10 ile 120 arasında bir tam sayı olarak girin."),
  graduation_year: intField(1923, 2050, "Mezuniyet yılını 4 haneli girin (1923–2050)."),
  privacy_accepted: z.preprocess(
    (value) => value === true || value === "true",
    z.literal(true, {
      errorMap: () => ({ message: "Devam etmek için aydınlatma metnini onaylamanız gerekir." }),
    }),
  ),
});

export type MemberInput = z.infer<typeof memberSchema>;

export type Member = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  profession: string;
  class_name: string | null;
  age: number;
  graduation_year: number;
  privacy_accepted: boolean;
  consent_at: string | null;
  consent_version: string | null;
  created_at: string;
};

export type RegisterResult = { ok: true } | { ok: false; error: string };

export const registerMember = ({ data }: { data: MemberInput }) =>
  apiRequest<RegisterResult>("register.php", { body: data });

export const listMembers = ({ data }: { data: { password: string } }) =>
  apiRequest<Member[]>("admin.php", { body: { ...data, action: "members" } });

export const deleteMember = ({ data }: { data: { password: string; id: string } }) =>
  apiRequest<{ ok: true }>("admin.php", { body: { ...data, action: "deleteMember" } });
