import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const MapSelection = () => {
  const { maps, selectMap } = useContext(GameContext);

  return (
    <div className="map-selection-container">
      <h1>던전 선택</h1>
      <div className="map-grid">
        {Object.values(maps).map(map => (
          <div
            key={map.id}
            className="map-card"
            onClick={() => selectMap(map.id)}
          >
            <div className="map-info">
              <h2>{map.name}</h2>
              <p>몬스터: {map.monster.name}</p>
              <button className="btn-select">선택</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapSelection;
