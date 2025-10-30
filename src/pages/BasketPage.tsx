
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import BasketSummary from "../components/customer/BasketSummary";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function BasketPage() {
    const navigate = useNavigate();

    return (
        <Box sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                sx={{ mb: 3 }}
            >
                Continue Shopping
            </Button>

            <Typography variant="h4" gutterBottom>
                Your Basket
            </Typography>

            <BasketSummary />
        </Box>
    );
}

