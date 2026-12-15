import { z } from "zod";
const addAppSchema = z.object({
  name: z.string({ message: "Yêu cầu tên" }).min(1, { message: "Yêu cầu tên" }),
  repoLink: z
    .string({ message: "Yêu cầu link" })
    .min(1, { message: "Yêu cầu link" }),
  description: z.string().optional(),
  showDialog: z.boolean().optional(),
  loading: z.boolean().optional(),
  cancelDisabled: z.boolean().optional(),
});

export default addAppSchema;
