import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const CharacterSelection = () => {
  const { characters, currentCharacter, changeCharacter, setGameState } = useContext(GameContext);

  return (
    <div className="character-selection-container">
      <button className="btn-back" onClick={() => setGameState('battle')}>
        ← 돌아가기
      </button>

      <h2>캐릭터 교체</h2>
      <div className="characters-grid">
        {Object.values(characters).map(character => (
          <button
            key={character.id}
            className={`character-card ${currentCharacter === character.id ? 'active' : ''}`}
            onClick={() => changeCharacter(character.id)}
          >
            <h3>{character.name}</h3>
            <div className="hp-bar">
              <div
                className="hp-fill"
                style={{ width: `${(character.hp / character.maxHp) * 100}%` }}
              ></div>
            </div>
            <p className="hp-text">
              {character.hp}/{character.maxHp} HP
            </p>
            <p className="stats">
              공격: {character.attack} / 방어: {character.defense}
            </p>
            {currentCharacter === character.id && (
              <p className="current-indicator">현재 사용 중</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CharacterSelection;
