import { memo } from "react";
import type { FC } from "react";

import { m } from "../paraglide/messages.js";
import { GRIP_CLASS_NAME, RESIZER_CLASS_NAME } from "./types.ts";
import { useMenuResize } from "./use-menu-resize.ts";

interface Props {
	/** The drawer this handle resizes, so a screen reader can say what is being moved. */
	readonly controls: string;
}

/**
 * The edge the country drawer is dragged by: the seam it shares with the globe, which is its right
 * edge as a column and its top edge as a sheet. As a sheet it is padded out to a finger's width,
 * because a miss there does not land on nothing: it lands on the map, or on a list at the top of
 * its scroll, and the browser reads the drag that follows as a pull to refresh.
 */
export const MenuResizer: FC<Props> = memo(({ controls }) => {
	const { orientation, resizeProps, value, valueMax, valueMin } = useMenuResize();

	return (
		<div
			// oxlint-disable-next-line react/jsx-props-no-spreading -- The handlers `useMove` returns are its interface, and naming them here would freeze a list that is react-aria's to change.
			{...resizeProps}
			// oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An `hr` is a thematic break with nowhere to put the grip, and this separator is focusable.
			role="separator"
			// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A focusable separator with a value is a widget in WAI-ARIA, moved with the arrow keys, so it must take focus.
			tabIndex={0}
			className={RESIZER_CLASS_NAME}
			aria-controls={controls}
			aria-label={m.menu_resize()}
			aria-orientation={orientation}
			aria-valuemax={valueMax}
			aria-valuemin={valueMin}
			aria-valuenow={value}
		>
			<div className={GRIP_CLASS_NAME} />
		</div>
	);
});
MenuResizer.displayName = "MenuResizer";
