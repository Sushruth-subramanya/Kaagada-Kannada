import { useAuth } from "react-oidc-context";



export default function LoginPage() {
  const auth = useAuth();
  return (
    <main className="screen doodles">
      <section className="card">
        <h1>Namaskara</h1>
        <p>Learn Kannada with a quick login</p>
        <button onClick={() => auth.signinRedirect({ extraQueryParams: { identity_provider: "Google" } })}>
  Login with Google
</button>
        <p>— or use email and password —</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Email" aria-label="Email" />
          <input type="password" placeholder="Password" aria-label="Password" />
          <button>Log in</button>
        </form>
        <p>New here? <a aria-disabled="true">Sign up</a></p>
      </section>
    </main>
  );
}
