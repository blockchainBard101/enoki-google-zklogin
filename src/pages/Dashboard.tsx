import { useCurrentAccount, useDisconnectWallet } from "@mysten/dapp-kit";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const currentAccount = useCurrentAccount();
  const { mutate: disconnect } = useDisconnectWallet();
  const navigate = useNavigate();

  const handleDisconnect = () => {
    disconnect();
    navigate("/");
  };

  if (!currentAccount) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-box">
          <p>No account connected. Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Successfully logged in with Google!</p>
        </div>

        <div className="account-section">
          <h2>Account Information</h2>
          <div className="info-item">
            <span className="info-label">Address:</span>
            <span className="info-value">{currentAccount.address}</span>
          </div>
        </div>

        <button className="disconnect-btn" onClick={handleDisconnect}>
          Disconnect Wallet
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

