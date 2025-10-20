
import { useKeycloak } from "@react-keycloak/web";

export default function LoginPage() {
    const { keycloak } = useKeycloak();

    return (
        <div>
            <h1>Owner Login</h1>
            <button onClick={() => keycloak.login()}>Log in</button>
        </div>
    );
}


