import React, { createContext, useState, useCallback } from 'react';

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState('mapSelection');
  const [selectedMap, setSelectedMap] = useState(null);
  const [currentCharacter, setCurrentCharacter] = useState('warrior');
  const [currentMonster, setCurrentMonster] = useState(null);
  const [selectedBodyPart, setSelectedBodyPart] = useState(null);
  const [battleLog, setBattleLog] = useState([]);

  // 캐릭터 데이터
  const [characters, setCharacters] = useState({
    warrior: {
      id: 'warrior',
      name: '전사',
      hp: 100,
      maxHp: 100,
      attack: 15,
      defense: 10,
      skills: [
        { id: 'slash', name: '베기', damage: 20, accuracy: 95 },
        { id: 'powerSlash', name: '강력한 베기', damage: 35, accuracy: 85 },
        { id: 'defend', name: '방어', damage: 0, accuracy: 100 },
        { id: 'heal', name: '체력 회복', damage: -30, accuracy: 100 }
      ]
    },
    mage: {
      id: 'mage',
      name: '마법사',
      hp: 70,
      maxHp: 70,
      attack: 10,
      defense: 5,
      skills: [
        { id: 'fireball', name: '파이어볼', damage: 30, accuracy: 90 },
        { id: 'iceSpear', name: '아이스 스피어', damage: 25, accuracy: 95 },
        { id: 'teleport', name: '텔레포트', damage: 0, accuracy: 100 },
        { id: 'heal', name: '마법 치유', damage: -40, accuracy: 100 }
      ]
    }
  });

  // 아이템 데이터
  const [inventory, setInventory] = useState({
    potion: { id: 'potion', name: '포션', effect: 30, quantity: 5 },
    superPotion: { id: 'superPotion', name: '슈퍼 포션', effect: 60, quantity: 2 },
    antidote: { id: 'antidote', name: '해독제', effect: 0, quantity: 3 }
  });

  // 맵 데이터
  const [maps] = useState({
    map1: {
      id: 'map1',
      name: '숲의 던전',
      monster: {
        id: 'goblin',
        name: '고블린',
        hp: 50,
        maxHp: 50,
        attack: 8,
        defense: 3,
        image: '🟢',
        bodyParts: {
          head: { name: '머리', defense: 2 },
          body: { name: '몸', defense: 4 },
          leftArm: { name: '왼팔', defense: 1 },
          rightArm: { name: '오른팔', defense: 1 }
        }
      }
    },
    map2: {
      id: 'map2',
      name: '얼음 동굴',
      monster: {
        id: 'iceWizard',
        name: '아이스 위저드',
        hp: 70,
        maxHp: 70,
        attack: 12,
        defense: 5,
        image: '❄️',
        bodyParts: {
          head: { name: '머리', defense: 3 },
          body: { name: '몸', defense: 5 },
          leftArm: { name: '왼팔', defense: 2 },
          rightArm: { name: '오른팔', defense: 2 }
        }
      }
    }
  });

  const selectMap = useCallback((mapId) => {
    setSelectedMap(mapId);
    setGameState('mapView');
    setBattleLog([]);
  }, []);

  const enterBattle = useCallback((monster) => {
    setCurrentMonster({ ...monster });
    setGameState('battle');
    setSelectedBodyPart(null);
    setBattleLog(['전투가 시작되었습니다!']);
  }, []);

  const selectBodyPart = useCallback((bodyPart) => {
    setSelectedBodyPart(bodyPart);
  }, []);

  const goToSkillSelection = useCallback(() => {
    if (selectedBodyPart) {
      setGameState('skillSelection');
    }
  }, [selectedBodyPart]);

  const goToItemSelection = useCallback(() => {
    setGameState('itemSelection');
  }, []);

  const goToCharacterSelection = useCallback(() => {
    setGameState('characterSelection');
  }, []);

  const useSkill = (skillId) => {
    setCharacters(prevCharacters => {
      const currentChar = prevCharacters[currentCharacter];
      const skill = currentChar.skills.find(s => s.id === skillId);
      
      if (skill) {
        const damage = Math.max(1, Math.floor(skill.damage * (0.8 + Math.random() * 0.4)));
        const newLog = [...battleLog, `${currentChar.name}이(가) ${skill.name}을(를) 시전했다!`];
        
        if (skill.damage < 0) {
          // 회복 스킬
          const healAmount = Math.abs(skill.damage);
          const actualHeal = Math.min(healAmount, currentChar.maxHp - currentChar.hp);
          newLog.push(`${actualHeal}의 체력을 회복했다!`);
          setBattleLog(newLog);
          
          return {
            ...prevCharacters,
            [currentCharacter]: {
              ...currentChar,
              hp: currentChar.hp + actualHeal
            }
          };
        } else {
          // 공격 스킬
          newLog.push(`${selectedBodyPart}를(을) 공격했다!`);
          newLog.push(`몬스터에게 ${damage}의 피해를 입혔다!`);
          
          setCurrentMonster(prev => {
            if (!prev) return prev;
            const newHp = Math.max(0, prev.hp - damage);
            if (newHp <= 0) {
              newLog.push('몬스터를 쓰러뜨렸다!');
              setTimeout(() => {
                setGameState('mapView');
              }, 1500);
            }
            return { ...prev, hp: newHp };
          });
          
          setBattleLog(newLog);
          setSelectedBodyPart(null);
          setGameState('battle');
          return prevCharacters;
        }
      }
      return prevCharacters;
    });
  };

  const useItem = (itemId) => {
    setCharacters(prevCharacters => {
      const currentChar = prevCharacters[currentCharacter];
      const item = inventory[itemId];
      
      if (item && item.quantity > 0) {
        const newLog = [...battleLog, `${item.name}을(를) 사용했다!`];
        const healAmount = item.effect;
        const actualHeal = Math.min(healAmount, currentChar.maxHp - currentChar.hp);
        
        newLog.push(`${actualHeal}의 체력을 회복했다!`);
        setBattleLog(newLog);
        
        setInventory(prev => ({
          ...prev,
          [itemId]: {
            ...prev[itemId],
            quantity: prev[itemId].quantity - 1
          }
        }));
        
        setGameState('battle');
        
        return {
          ...prevCharacters,
          [currentCharacter]: {
            ...currentChar,
            hp: currentChar.hp + actualHeal
          }
        };
      }
      return prevCharacters;
    });
  };

  const changeCharacter = useCallback((characterId) => {
    setCurrentCharacter(characterId);
    setBattleLog(prev => [...prev, `${characters[characterId].name}로 교대했다!`]);
    setGameState('battle');
  }, [characters]);

  const flee = useCallback(() => {
    setGameState('mapView');
    setCurrentMonster(null);
    setSelectedBodyPart(null);
    setBattleLog([]);
  }, []);

  const returnToMapSelection = useCallback(() => {
    setGameState('mapSelection');
    setSelectedMap(null);
    setCurrentMonster(null);
    setSelectedBodyPart(null);
    setBattleLog([]);
  }, []);

  const value = {
    gameState,
    setGameState,
    selectedMap,
    setSelectedMap,
    currentCharacter,
    setCurrentCharacter,
    currentMonster,
    setCurrentMonster,
    selectedBodyPart,
    setSelectedBodyPart,
    battleLog,
    setBattleLog,
    characters,
    setCharacters,
    inventory,
    setInventory,
    maps,
    selectMap,
    enterBattle,
    selectBodyPart,
    goToSkillSelection,
    goToItemSelection,
    goToCharacterSelection,
    useSkill,
    useItem,
    changeCharacter,
    flee,
    returnToMapSelection
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};
