import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const MapView = () => {
  const { selectedMap, maps, enterBattle, returnToMapSelection } = useContext(GameContext);
  const map = maps[selectedMap];

  if (!map) return null;

  return (
    <div className="map-view-container">
      <button className="btn-back" onClick={returnToMapSelection}>← 뒤로가기</button>
      
      <h1>{map.name}</h1>
      <div className="monster-encounter">
        <p>몬스터를 발견했다!</p>
        <div
          className="monster-image"
          onClick={() => enterBattle(map.monster)}
        >
          {map.monster.image}
        </div>
        <p className="monster-name">{map.monster.name}</p>
        <p className="monster-hp">HP: {map.monster.hp}/{map.monster.maxHp}</p>
        <p className="click-hint">클릭하여 전투 시작</p>
      </div>
    </div>
  );
};

export default MapView;
