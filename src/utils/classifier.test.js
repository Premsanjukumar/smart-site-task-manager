const { classifyTask } = require('./classifier');

describe('classifyTask', () => {
  test('classifies scheduling task with entities', () => {
    const task = {
      title: 'Schedule meeting',
      description: 'with John Doe on 12/25/2025 at office',
      priority: 'medium'
    };
    const result = classifyTask(task);

    expect(result.category).toBe('scheduling');
    expect(result.priority).toBe('medium');
    expect(result.extracted_entities.dates).toContain('12/25/2025');
    expect(result.extracted_entities.persons).toContain('John Doe');
    expect(result.extracted_entities.locations).toContain('office');
    expect(result.suggested_actions).toEqual(['Schedule meeting', 'Set reminder', 'Send calendar invite', 'Prepare agenda']);
  });

  test('detects high priority technical task', () => {
    const task = {
      title: 'Urgent bug fix',
      description: 'Server is down, assign to Jane Smith',
      priority: 'medium'
    };
    const result = classifyTask(task);

    expect(result.category).toBe('technical');
    expect(result.priority).toBe('high');
    expect(result.extracted_entities.persons).toContain('Jane Smith');
    expect(result.suggested_actions).toEqual(['Debug issue', 'Deploy fix', 'Update documentation', 'Run tests']);
  });

  test('classifies finance task with low priority', () => {
    const task = {
      title: 'Review budget',
      description: 'Low priority task for next month',
      priority: 'medium'
    };
    const result = classifyTask(task);

    expect(result.category).toBe('finance');
    expect(result.priority).toBe('low');
    expect(result.suggested_actions).toEqual(['Review budget', 'Process payment', 'Update financial records', 'Generate report']);
  });

  test('handles general category with no entities', () => {
    const task = {
      title: 'Clean desk',
      description: '',
      priority: 'medium'
    };
    const result = classifyTask(task);

    expect(result.category).toBe('general');
    expect(result.priority).toBe('medium');
    expect(result.extracted_entities.dates).toEqual([]);
    expect(result.extracted_entities.persons).toEqual([]);
    expect(result.extracted_entities.locations).toEqual([]);
    expect(result.suggested_actions).toEqual(['Review task', 'Assign to team member', 'Update status', 'Add notes']);
  });
});