import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const ItemSelection = () => {
  const { inventory, useItem, setGameState } = useContext(GameContext);

  return (
    <div className="item-selection-container">
      <button className="btn-back" onClick={() => setGameState('battle')}>
        ← 돌아가기
      </button>

      <h2>아이템 선택</h2>
      <div className="items-grid">
        {Object.values(inventory).map(item => (
          <button
            key={item.id}
            className={`item-card ${item.quantity === 0 ? 'unavailable' : ''}`}
            onClick={() => item.quantity > 0 && useItem(item.id)}
            disabled={item.quantity === 0}
          >
            <h3>{item.name}</h3>
            <p className="item-effect">효과: +{item.effect} HP</p>
            <p className="item-quantity">수량: {item.quantity}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ItemSelection;
