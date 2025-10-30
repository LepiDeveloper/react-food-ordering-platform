import { useKeycloak } from "@react-keycloak/web";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import StorefrontIcon from "@mui/icons-material/Storefront";

export default function LoginPage() {
    const { keycloak } = useKeycloak();
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                padding: "2rem",
                backgroundColor: "#f5f5f5"
            }}
        >
            <Card sx={{ maxWidth: 500, width: "100%" }}>
                <CardContent sx={{ textAlign: "center", py: 6, px: 4 }}>
                    <Typography variant="h3" gutterBottom sx={{ mb: 2 }}>
                        Keep Dishes Going
                    </Typography>

                    <Typography variant="h6" color="text.secondary" sx={{ mb: 6 }}>
                        Welcome! Choose how you'd like to continue
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <Button
                            variant="contained"
                            size="large"
                            fullWidth
                            startIcon={<RestaurantIcon />}
                            onClick={() => navigate("/customer/dashboard")}
                            sx={{ py: 2, fontSize: "1.1rem" }}
                        >
                            Continue as Customer
                        </Button>

                        <Button
                            variant="outlined"
                            size="large"
                            fullWidth
                            startIcon={<StorefrontIcon />}
                            onClick={() =>
                                keycloak.login({ redirectUri: window.location.origin + "/auth" })
                            }
                            sx={{ py: 2, fontSize: "1.1rem" }}
                        >
                            Owner Login
                        </Button>
                    </Box>

                    <Typography variant="caption" color="text.secondary" sx={{ mt: 4, display: "block" }}>
                        Customers can browse without logging in
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}