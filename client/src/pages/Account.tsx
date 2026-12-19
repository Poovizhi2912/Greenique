import { logout } from "@/api/auth";
import { useCartState, useLoginState, useNavigationState } from "@/store";

export default function Account() {
  const { user, setUser } = useLoginState();
  const { setCurrentPage } = useNavigationState();
  const setCartItems = useCartState((state) => state.setItems);

  const displayName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() || user?.email || "Account";

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error(err);
    }
    setCartItems([]);
    setUser(null);
    setCurrentPage("home");
  };

  return (
    <div className="account-page">
      <div className="account-card">
        <div className="account-header">
          <div>
            <p className="account-kicker">Account settings</p>
            <h1>{displayName}</h1>
            <p className="account-subtitle">Review the name and email saved on your Greenique account.</p>
          </div>
          <button type="button" className="account-logout-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>

        <dl className="account-details">
          <div>
            <dt>Username</dt>
            <dd>{displayName}</dd>
          </div>
          <div>
            <dt>First name</dt>
            <dd>{user?.firstName || "—"}</dd>
          </div>
          <div>
            <dt>Last name</dt>
            <dd>{user?.lastName || "—"}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user?.email || "—"}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
