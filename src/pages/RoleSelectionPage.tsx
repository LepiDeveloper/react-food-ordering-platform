
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import StorefrontIcon from "@mui/icons-material/Storefront";

export default function RoleSelectionPage() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "80vh",
                padding: "2rem"
            }}
        >
            <Box sx={{ maxWidth: 900, width: "100%" }}>
                <Typography variant="h3" align="center" gutterBottom sx={{ mb: 4 }}>
                    Welcome to Keep Dishes Going
                </Typography>

                <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
                    How would you like to continue?
                </Typography>

                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card
                            sx={{
                                height: "100%",
                                cursor: "pointer",
                                transition: "all 0.3s",
                                "&:hover": {
                                    transform: "scale(1.05)",
                                    boxShadow: 6
                                }
                            }}
                            onClick={() => navigate("/customer/dashboard")}
                        >
                            <CardContent sx={{ textAlign: "center", py: 6 }}>
                                <RestaurantIcon sx={{ fontSize: 80, color: "primary.main", mb: 2 }} />
                                <Typography variant="h4" gutterBottom>
                                    Customer
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                                    Browse restaurants and order delicious food
                                </Typography>
                                <Button variant="contained" size="large" fullWidth>
                                    Continue as Customer
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card
                            sx={{
                                height: "100%",
                                cursor: "pointer",
                                transition: "all 0.3s",
                                "&:hover": {
                                    transform: "scale(1.05)",
                                    boxShadow: 6
                                }
                            }}
                            onClick={() => navigate("/owner/dashboard")}
                        >
                            <CardContent sx={{ textAlign: "center", py: 6 }}>
                                <StorefrontIcon sx={{ fontSize: 80, color: "secondary.main", mb: 2 }} />
                                <Typography variant="h4" gutterBottom>
                                    Owner
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                                    Manage your restaurant and dishes
                                </Typography>
                                <Button variant="contained" size="large" fullWidth color="secondary">
                                    Continue as Owner
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
}

