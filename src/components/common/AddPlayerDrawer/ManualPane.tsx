import * as _ from "lodash-es";
import { use, useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { FormattedMessage } from "react-intl";

import { Button, Stack, Typography } from "@mui/joy";

import AddPlayerForm, {
  AddPlayerFormFields,
} from "@/components/common/AddPlayerForm";
import AnalyticsContext from "@/components/contexts/AnalyticsContext";
import { Game, Player, createPlayer } from "@/game";

interface ManualPaneProps {
  game: Game;
  isActive: boolean;
  onSubmit: (player: Player) => void;
}

const ManualPane = ({ game, isActive, onSubmit }: ManualPaneProps) => {
  const { trackEvent } = use(AnalyticsContext);

  const form = useForm<AddPlayerFormFields>({
    mode: "onChange",
    defaultValues: {
      playerName: "",
      caveName: "REGULAR_CAVE",
      caveCardCount: 0,
    },
  });
  const {
    formState: { isValid },
    handleSubmit,
  } = form;

  const caveNameOptions = useMemo(
    () => _.uniq(game.deck.caves.map((c) => c.name)),
    [game.deck.caves],
  );

  useEffect(() => {
    if (isActive) {
      form.setFocus("playerName");
    } else {
      form.reset();
    }
  }, [isActive, form]);

  const handleCreate = (values: AddPlayerFormFields) => {
    const cave = game.deck.caves.find((c) => c.name === values.caveName);
    if (!cave) {
      return;
    }

    const player = createPlayer(values.playerName, {
      ...cave,
      cardCount: values.caveCardCount,
    });

    trackEvent("add-player-manual");
    onSubmit(player);
  };

  return (
    <Stack
      gap={3}
      justifyContent={{ xs: "space-between", md: "normal" }}
      sx={{ height: "100%" }}
    >
      <Stack gap={2}>
        <Typography level="body-sm">
          <FormattedMessage
            id="AddPlayerDrawer.ManualPane.instructions"
            defaultMessage="Please enter the name of the player you want to add and the number of cards they have in their cave."
          />
        </Typography>

        <FormProvider {...form}>
          <AddPlayerForm
            caveNameOptions={caveNameOptions}
            existingPlayers={game.players}
            onSubmit={handleSubmit(handleCreate)}
          />
        </FormProvider>
      </Stack>

      <Button
        fullWidth
        color="primary"
        disabled={!isValid}
        onClick={handleSubmit(handleCreate)}
      >
        <FormattedMessage
          id="AddPlayerDrawer.ManualPane.create"
          defaultMessage="Add player"
        />
      </Button>
    </Stack>
  );
};

export default ManualPane;
