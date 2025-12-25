
import React, { useEffect, useRef } from 'react';
import { TimelineCard, MetricType } from '../types';
import Card from './Card';
import Slot from './Slot';

interface TimelineProps {
  cards: TimelineCard[];
  metric: MetricType;
  onPlace: (index: number) => void;
  isInteractable: boolean;
  activePlayerColor: 'blue' | 'red';
}

const Timeline: React.FC<TimelineProps> = ({ cards, metric, onPlace, isInteractable, activePlayerColor }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to center/end when cards are added
  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      container.scrollTo({
        left: container.scrollWidth,
        behavior: 'smooth'
      });
    }
  }, [cards.length]);

  return (
    <div 
      ref={scrollRef}
      className="w-full h-full flex items-center overflow-x-auto py-2 px-4 scroll-smooth custom-scrollbar"
    >
      <div className="flex items-center min-w-max h-full gap-1.5 sm:gap-2 mx-auto px-[5vw]">
        {/* Starting Slot */}
        <Slot 
          onClick={() => onPlace(0)} 
          isInteractable={isInteractable} 
          color={activePlayerColor}
        />

        {cards.map((card, idx) => {
          let cardColor: 'blue' | 'red' | 'green' = 'green';
          if (card.placedBy === 1) cardColor = 'blue';
          if (card.placedBy === 2) cardColor = 'red';

          return (
            <React.Fragment key={`${card.alpha3Code}-${idx}`}>
              <Card 
                country={card} 
                metric={metric} 
                color={cardColor} 
                isSmall 
                isWrong={card.isWrong}
              />
              <Slot 
                onClick={() => onPlace(idx + 1)} 
                isInteractable={isInteractable} 
                color={activePlayerColor}
              />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
