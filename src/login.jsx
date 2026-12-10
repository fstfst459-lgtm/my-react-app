
function Login() {
    return (
        <div className="container">
            <div className="login-box">
                <h1>Welcome Back</h1>
                <p>Please login to your account</p>

                <form>
                    <label>Email Address</label>
                    <input type="email" placeholder="Email" required />

                    <label>Password</label>
                    <input type="password" placeholder="Password" required />

                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
