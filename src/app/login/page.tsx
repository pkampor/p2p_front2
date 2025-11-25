"use client";
import { apiClient } from "@/api/client";
import { LoginCredentials } from "@/api/client/auth";
import { ROUTES } from "@/constants";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";

export default function LoginPage() {
  const router = useRouter();
  const t = useTranslations("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState } = useForm({
    defaultValues: { login: "", password: "" },
  });

  const onSubmit = async (data: LoginCredentials) => {
    try {
      setLoading(true);
      setError(null);

      const result = await apiClient.auth.login(data);

      if (result.success) {
        router.push(ROUTES.HOME);
        router.refresh();
      } else {
        setError(result.message || t("errors.loginFailed"));
      }
    } catch (err) {
      setError(t("errors.networkError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <main className="ant-card">
        <h1 className="ant-card-title">{t("title")}</h1>

        {error && (
          <div className="ant-alert ant-alert-error">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="ant-form-item">
            <label className="ant-form-item-label">{t("username.label")}</label>
            <div className="ant-form-item-control">
              <input
                className="ant-input"
                placeholder={t("username.placeholder")}
                {...register("login", { required: true, maxLength: 255 })}
                aria-invalid={formState.errors.login ? "true" : "false"}
              />
              {formState.errors.login && (
                <div className="ant-form-item-explain-error">
                  {formState.errors.login.type === "required" &&
                    t("username.required")}
                  {formState.errors.login.type === "maxLength" &&
                    t("username.maxLength")}
                </div>
              )}
            </div>
          </div>

          <div className="ant-form-item">
            <label className="ant-form-item-label">{t("password.label")}</label>
            <div className="ant-form-item-control">
              <input
                className="ant-input"
                type="password"
                placeholder={t("password.placeholder")}
                {...register("password", { required: true, maxLength: 255 })}
                aria-invalid={formState.errors.password ? "true" : "false"}
              />
              {formState.errors.password && (
                <div className="ant-form-item-explain-error">
                  {formState.errors.password.type === "required" &&
                    t("password.required")}
                  {formState.errors.password.type === "maxLength" &&
                    t("password.maxLength")}
                </div>
              )}
            </div>
          </div>

          <button
            className="ant-btn ant-btn-primary"
            type="submit"
            disabled={loading}
          >
            {loading ? t("submitting") : t("submit")}
          </button>
        </form>
      </main>
    </div>
  );
}
