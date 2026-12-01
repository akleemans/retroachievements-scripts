import { AchievementSet, define as $ } from '@cruncheevos/core'
const set = new AchievementSet({ gameId: 1395, title: 'Motocross Maniacs' })

set.addAchievement({
  id: 25147,
  badge: '25595',
  title: 'Wary Driver',
  description: 'Qualify on Course 3 without crashing.',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem', '8bit', 0xc018, '=', 'Value', '', 3],
    ['AndNext', 'Delta', '8bit', 0xc006, '=', 'Value', '', 4],
    ['', 'Mem', '8bit', 0xc006, '=', 'Value', '', 5, 1],
    ['ResetIf', 'Mem', '8bit', 0xc006, '=', 'Value', '', 6],
    ['ResetIf', 'Mem', '8bit', 0xcc10, '>', 'Value', '', 121],
    ['', 'Delta', '8bit', 0xc580, '>', 'Value', '', 0],
    ['', 'Delta', '8bit', 0xc581, '>', 'Value', '', 0],
    ['Trigger', 'Mem', '8bit', 0xc580, '=', 'Value', '', 0],
    ['Trigger', 'Mem', '8bit', 0xc581, '=', 'Value', '', 0],
    ['Trigger', 'Mem', '8bit', 0xc591, '=', 'Value', '', 0],
  ),
})

set.addAchievement({
  id: 25151,
  badge: '25599',
  title: 'Championship Driver',
  description: 'Qualify on Course 7 without crashing.',
  points: 25,
  conditions: $(
    ['AndNext', 'Mem', '8bit', 0xc018, '=', 'Value', '', 7],
    ['AndNext', 'Delta', '8bit', 0xc006, '=', 'Value', '', 4],
    ['', 'Mem', '8bit', 0xc006, '=', 'Value', '', 5, 1],
    ['ResetIf', 'Mem', '8bit', 0xc006, '=', 'Value', '', 6],
    ['ResetIf', 'Mem', '8bit', 0xcc10, '>', 'Value', '', 121],
    ['', 'Delta', '8bit', 0xc580, '>', 'Value', '', 0],
    ['', 'Delta', '8bit', 0xc581, '>', 'Value', '', 0],
    ['Trigger', 'Mem', '8bit', 0xc580, '=', 'Value', '', 0],
    ['Trigger', 'Mem', '8bit', 0xc581, '=', 'Value', '', 0],
    ['Trigger', 'Mem', '8bit', 0xc591, '=', 'Value', '', 0],
  ),
})

export default set
