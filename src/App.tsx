/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AnimatePresence, MotionConfig} from 'motion/react';
import {useEffect, useState} from 'react';
import {EntranceGate} from './components/EntranceGate';
import {MagicalTouchCanvas} from './components/MagicalTouchCanvas';
import {QueenStoryReveal} from './components/QueenStoryReveal';
import {RoyalEnvelope} from './components/RoyalEnvelope';
import {romanticAudio} from './utils/romanticAudio';

type Stage = 'entrance' | 'envelope' | 'story';

export default function App() {
  const [stage, setStage] = useState<Stage>('entrance');
  const [celebrationTrigger, setCelebrationTrigger] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    return () => {
      romanticAudio.stop();
    };
  }, []);

  const handleEnter = () => {
    setCelebrationTrigger((c) => c + 1);
    const started = romanticAudio.start();
    if (started) {
      setIsMusicPlaying(true);
    }
    setStage('envelope');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleEnvelopeOpened = () => {
    setCelebrationTrigger((c) => c + 1);
    setStage('story');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleRestart = () => {
    romanticAudio.stop();
    setIsMusicPlaying(false);
    setStage('entrance');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCelebrate = () => {
    setCelebrationTrigger((c) => c + 1);
  };

  const handleToggleMusic = () => {
    const nextState = romanticAudio.toggle();
    setIsMusicPlaying(nextState);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FDFBF7] text-[#1E1818]">
        <MagicalTouchCanvas celebrationTrigger={celebrationTrigger} ambientPetals />
        <AnimatePresence mode="wait">
          {stage === 'entrance' && (
            <EntranceGate key="entrance" onEnter={handleEnter} />
          )}
          {stage === 'envelope' && (
            <RoyalEnvelope
              key="envelope"
              onOpened={handleEnvelopeOpened}
              onSparkleBurst={handleCelebrate}
            />
          )}
          {stage === 'story' && (
            <QueenStoryReveal
              key="story"
              onRestart={handleRestart}
              onCelebrate={handleCelebrate}
              isMusicPlaying={isMusicPlaying}
              onToggleMusic={handleToggleMusic}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
