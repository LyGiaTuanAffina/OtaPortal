import z from "zod";

const buildBundleSchema = z.object({
  app: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
  }),

  nativeVersion: z.object({
    id: z.string().min(1),
    version: z.string().min(1),
  }),

  branch: z.object({
    name: z.string().min(1),
    commit: z.string().min(1),
  }),

  platform: z.object({
    value: z.enum(["android", "ios"]),
  }),

  bundleVersion: z
    .string({
      message: "Nhập bundle version",
    })
    .min(1, { message: "Nhập bundle version" }),
});

export default buildBundleSchema;
