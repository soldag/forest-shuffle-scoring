import AddIcon from "@mui/icons-material/Add";
import { ButtonProps, IconButton } from "@mui/joy";

import { mergeSx } from "@/utils/sx";

type AddCardButtonProps = Omit<ButtonProps, "variant">;

const AddCardButton = ({
  ref,
  sx,
  ...otherProps
}: AddCardButtonProps & { ref?: React.Ref<HTMLButtonElement> }) => (
  <IconButton
    {...otherProps}
    ref={ref}
    variant="outlined"
    sx={mergeSx(sx, {
      borderStyle: "dashed",
    })}
  >
    <AddIcon />
  </IconButton>
);

export default AddCardButton;
