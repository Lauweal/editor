import { Toolbar } from "radix-ui";
import { TextBIcon, ArrowUUpLeftIcon, ArrowUUpRightIcon } from '@phosphor-icons/react'
import { Toggle } from "~/components/base/toggle";
import { Separator } from "~/components/base/separator";

export default function RichToolbar() {
    return (
        <div className="flex flex-wrap items-center gap-1 p-2">
            <Toggle size="sm" variant="default" aria-label="Toggle bookmark" className="px-1 cursor-pointer">
                <ArrowUUpLeftIcon weight="regular" size={12} />
            </Toggle>
            <Toggle size="sm" variant="default" aria-label="Toggle bookmark" className="px-1 cursor-pointer">
                <ArrowUUpRightIcon weight="regular" size={12} />
            </Toggle>
            <Separator orientation="vertical" />
        </div>
    );
}