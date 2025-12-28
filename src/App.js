import './App.css';
import { GameProvider, GameContext } from './context/GameContext';
import { useContext } from 'react';
import MapSelection from './components/MapSelection';
import MapView from './components/MapView';
import BattleScreen from './components/BattleScreen';
import SkillSelection from './components/SkillSelection';
import ItemSelection from './components/ItemSelection';
import CharacterSelection from './components/CharacterSelection';

function GameContent() {
  const { gameState } = useContext(GameContext);

  return (
    <div className="game-content">
      {gameState === 'mapSelection' && <MapSelection />}
      {gameState === 'mapView' && <MapView />}
      {gameState === 'battle' && <BattleScreen />}
      {gameState === 'skillSelection' && <SkillSelection />}
      {gameState === 'itemSelection' && <ItemSelection />}
      {gameState === 'characterSelection' && <CharacterSelection />}
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <div className="App">
        <GameContent />
      </div>
    </GameProvider>
  );
}

export default App;
