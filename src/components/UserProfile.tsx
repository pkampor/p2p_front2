import { ROUTES } from "@/constants";
import Link from "next/link";
import { LogoutButton } from "./logout-button";

type UserProfileProps = {
  user?: any;
};

export default function UserProfile({ user }: UserProfileProps) {
  if (!user) {
    return (
      <div className="ant-result">
        <p className="ant-result-subtitle">No user information available.</p>
        <div className="ant-result-extra">
          <Link className="ant-btn ant-btn-primary" href={ROUTES.LOGIN}>
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ant-result ant-result-success">
      <div className="ant-result-icon">✓</div>
      <h2 className="ant-result-title">
        Welcome, {user.username || user.login || user.name || "user"}
      </h2>
      <p className="ant-result-subtitle">You're successfully signed in.</p>
      <LogoutButton />
    </div>
  );
}
