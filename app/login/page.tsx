"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import AppButton from "../_components/app-button";
import AppInput from "../_components/app-input";
import loginSchema from "./schema";
import { loginAction } from "./action";
import { toast, Toaster } from "sonner";
import { useRouter } from "next/navigation";
import { useUserContextData } from "../_context/user-context";

const LoginPage = () => {
  const router = useRouter();
  const { setUserData } = useUserContextData();
  const methods = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const submit = async (data: { username: string; password: string }) => {
    const restResponse = await loginAction(data);
    if (restResponse.status === 200) {
      const token = restResponse.data?.token;
      if (!token) {
        toast.error("Đã có lỗi xảy ra");
        return;
      }
      setUserData({ username: data.username, token: token });
      router.push("/home/app");
      return;
    }

    // Không có status nghĩa là portal không gọi được tới backend
    if (!restResponse.status) {
      toast.error("Không kết nối được tới server");
      return;
    }

    toast.error(
      restResponse.code === 1
        ? "Sai tài khoản hoặc mật khẩu"
        : restResponse.message,
    );
  };
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FormProvider {...methods}>
        <Box
          sx={{
            width: "500px",
            border: "1px solid black",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            borderRadius: "10px",
          }}
        >
          <Box sx={{ width: "100%" }}>
            <Controller
              name="username"
              render={({ field, fieldState }) => {
                return (
                  <AppInput
                    type="username"
                    label="Tài khoản"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                  />
                );
              }}
            />
          </Box>

          <Box sx={{ width: "100%" }}>
            <Controller
              name="password"
              render={({ field, fieldState }) => {
                return (
                  <AppInput
                    type="password"
                    label="Mật khẩu"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                  />
                );
              }}
            />
          </Box>

          <AppButton
            onClick={methods.handleSubmit(submit)}
            label="Đăng nhập"
            width={"100px"}
          />

          <Toaster position="top-right" richColors closeButton />
        </Box>
      </FormProvider>
    </Box>
  );
};

export default LoginPage;
