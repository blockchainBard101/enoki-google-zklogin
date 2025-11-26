import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useConnectWallet, useCurrentAccount, useWallets } from "@mysten/dapp-kit";
import { isEnokiWallet, EnokiWallet, AuthProvider } from "@mysten/enoki";
import "./Login.css";

const Login = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const navigate = useNavigate();
  const { mutate: connect } = useConnectWallet();
  const currentAccount = useCurrentAccount();
  const wallets = useWallets().filter(isEnokiWallet);

  const walletsByProvider = wallets.reduce(
    (map, wallet) => map.set(wallet.provider, wallet),
    new Map<AuthProvider, EnokiWallet>(),
  );

  const googleWallet = walletsByProvider.get('google');

  // Navigate to dashboard after successful connection
  useEffect(() => {
    if (currentAccount) {
      setIsConnecting(false);
      setTimeout(() => {
        navigate("/dashboard");
      }, 100);
    }
  }, [currentAccount, navigate]);

  const handleGoogleLogin = () => {
    if (!googleWallet) {
      console.error('Google wallet not available. Please check your Enoki configuration.');
      return;
    }
    
    setIsConnecting(true);
    connect({ wallet: googleWallet });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>Welcome</h1>
          <p>Sign in with Google to continue</p>
        </div>

        <button 
          className="google-btn" 
          onClick={handleGoogleLogin}
          disabled={isConnecting || !googleWallet}
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="google-icon"
          />
          {isConnecting ? "Connecting..." : "Continue with Google"}
        </button>

        {!googleWallet && (
          <p className="error-message">
            Google wallet not available. Please check your environment variables.
          </p>
        )}

        {currentAccount && (
          <div className="account-info">
            <p>Connected Account:</p>
            <p className="account-address">{currentAccount.address}</p>
          </div>
        )}

        <div className="login-footer">
          <p className="links">
            <a href="#">Privacy Policy</a> • <a href="#">Terms of Service</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

