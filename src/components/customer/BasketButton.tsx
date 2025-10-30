import { Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useBasket } from "../../hooks/useBasket";
import { useNavigate } from "react-router-dom";

export default function BasketButton() {
    const { data: basket } = useBasket();
    const navigate = useNavigate();

    const itemCount = basket?.totalItems || 0;

    return (
        <IconButton
            color="inherit"
            onClick={() => navigate("/customer/basket")}
        >
            <Badge badgeContent={itemCount} color="error">
                <ShoppingCartIcon />
            </Badge>
        </IconButton>
    );
}

