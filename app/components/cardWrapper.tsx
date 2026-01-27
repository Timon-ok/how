"use client";

import { Reorder } from "framer-motion";
import { ReactElement, useState } from "react";

interface CardWrapperProps {
    children: ReactElement[];
}

export default function CardWrapper({ children }){
    const [cards, setCards] = useState(children);

    return(
        <Reorder.Group
            axis="y"
            values={cards}
            onReorder={setCards}
            className="flex flex-col"
        >
            {cards.map((card, index) => (
                <Reorder.Item key={index} value={card} className="cursor-grab active:cursor-grabbing">
                    {card}
                </Reorder.Item>
            ))}
        </Reorder.Group>
    );
}