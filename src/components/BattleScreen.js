import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const BattleScreen = () => {
  const {
    currentMonster,
    currentCharacter,
    characters,
    selectedBodyPart,
    selectBodyPart,
    goToSkillSelection,
    goToItemSelection,
    goToCharacterSelection,
    flee,
    battleLog
  } = useContext(GameContext);

  const currentChar = characters[currentCharacter];

  if (!currentMonster || !currentChar) return null;

  return (
    <div className="battle-screen-container">
      {/* 상단: 몬스터 정보 및 부위 선택 */}
      <div className="battle-top">
        <div className="monster-section">
          <div className="monster-display">{currentMonster.image}</div>
          <h2>{currentMonster.name}</h2>
          <div className="hp-bar">
            <div
              className="hp-fill"
              style={{ width: `${(currentMonster.hp / currentMonster.maxHp) * 100}%` }}
            ></div>
          </div>
          <p className="hp-text">
            {currentMonster.hp}/{currentMonster.maxHp} HP
          </p>

          {/* 부위 선택 */}
          <div className="body-parts-selection">
            <p className="instruction">공격할 부위를 선택하세요:</p>
            <div className="body-parts-grid">
              {Object.entries(currentMonster.bodyParts).map(([key, part]) => (
                <button
                  key={key}
                  className={`body-part-btn ${selectedBodyPart === key ? 'selected' : ''}`}
                  onClick={() => selectBodyPart(key)}
                >
                  {part.name}
                </button>
              ))}
            </div>
            {selectedBodyPart && (
              <p className="selected-part">
                선택된 부위: {currentMonster.bodyParts[selectedBodyPart].name}
              </p>
            )}
          </div>
        </div>

        {/* 좌측: 내 캐릭터 정보 */}
        <div className="character-section">
          <h3>{currentChar.name}</h3>
          <div className="hp-bar">
            <div
              className="hp-fill"
              style={{ width: `${(currentChar.hp / currentChar.maxHp) * 100}%` }}
            ></div>
          </div>
          <p className="hp-text">
            {currentChar.hp}/{currentChar.maxHp} HP
          </p>
        </div>
      </div>

      {/* 중간: 전투 로그 */}
      <div className="battle-log">
        <h4>전투 로그:</h4>
        <div className="log-content">
          {battleLog.slice(-5).map((log, idx) => (
            <p key={idx} className="log-entry">
              {log}
            </p>
          ))}
        </div>
      </div>

      {/* 하단: 액션 버튼 */}
      <div className="battle-actions">
        <button
          className={`action-btn ${!selectedBodyPart ? 'disabled' : ''}`}
          onClick={goToSkillSelection}
          disabled={!selectedBodyPart}
        >
          공격
        </button>
        <button className="action-btn" onClick={goToItemSelection}>
          아이템 사용
        </button>
        <button className="action-btn" onClick={goToCharacterSelection}>
          캐릭터 교체
        </button>
        <button className="action-btn danger" onClick={flee}>
          도망치기
        </button>
      </div>
    </div>
  );
};

export default BattleScreen;
