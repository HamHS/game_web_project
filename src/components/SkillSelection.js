import React, { useContext } from 'react';
import { GameContext } from '../context/GameContext';

const SkillSelection = () => {
  const { currentCharacter, characters, useSkill, setGameState } = useContext(GameContext);
  const currentChar = characters[currentCharacter];

  if (!currentChar) return null;

  return (
    <div className="skill-selection-container">
      <button className="btn-back" onClick={() => setGameState('battle')}>
        ← 돌아가기
      </button>

      <h2>{currentChar.name}의 기술</h2>
      <div className="skills-grid">
        {currentChar.skills.map(skill => (
          <button
            key={skill.id}
            className="skill-card"
            onClick={() => useSkill(skill.id)}
          >
            <h3>{skill.name}</h3>
            <p className="skill-damage">
              {skill.damage < 0 ? `회복: ${Math.abs(skill.damage)}` : `데미지: ${skill.damage}`}
            </p>
            <p className="skill-accuracy">정확도: {skill.accuracy}%</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SkillSelection;
