import React from 'react';
import { BootSlide } from './components/slides/Part1_Boot';
import { AnxietySlide } from './components/slides/Part1_Anxiety';
import { TruthSlide } from './components/slides/Part1_Truth';
import { RolesSlide } from './components/slides/Part2_Roles';
import { CoderSlide } from './components/slides/Part2_Coder';
import { PMSlide } from './components/slides/Part2_PM';
import { DesignerSlide } from './components/slides/Part2_Designer';
// Part 3
import { HardwareSlide } from './components/slides/Part3_Hardware';
import { SoftwareSlide } from './components/slides/Part3_Software';
import { IntelSlide } from './components/slides/Part3_Intel';
// Part 4
import { TeammateSlide } from './components/slides/Part4_Teammate';
import { QuadrantSlide } from './components/slides/Part4_Quadrant';
import { ComboSlide } from './components/slides/Part4_Combo';
// Part 5
import { DefenseSlide } from './components/slides/Part5_Defense';
import { GraveyardSlide } from './components/slides/Part5_Graveyard';
// Part 6
import { TimelineSlide } from './components/slides/Part6_Timeline';
import { MentalSlide } from './components/slides/Part6_Mental';
import { DownloadSlide } from './components/slides/Part6_Download';

const App: React.FC = () => {
  return (
    <main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {/* Part 1: Awakening */}
      <BootSlide />
      <AnxietySlide />
      <TruthSlide />
      
      {/* Part 2: Class Selection */}
      <RolesSlide />
      <CoderSlide />
      <PMSlide />
      <DesignerSlide />
      
      {/* Part 3: The Arsenal */}
      <HardwareSlide />
      <SoftwareSlide />
      <IntelSlide />

      {/* Part 4: Strategy */}
      <TeammateSlide />
      <QuadrantSlide />
      <ComboSlide />
      
      {/* Part 5: Simulation */}
      <DefenseSlide />
      <GraveyardSlide />

      {/* Part 6: Endgame */}
      <TimelineSlide />
      <MentalSlide />
      <DownloadSlide />
    </main>
  );
};

export default App;