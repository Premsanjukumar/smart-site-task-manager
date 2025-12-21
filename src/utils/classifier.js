// Utility function to intelligently classify tasks
const classifyTask = (task) => {
  const { title, description, priority: inputPriority } = task;
  const fullText = `${title} ${description || ''}`;
  const text = fullText.toLowerCase();

  // Category detection
  let category = 'general';
  if (text.includes('meeting') || text.includes('schedule') || text.includes('deadline') || text.includes('calendar')) {
    category = 'scheduling';
  } else if (text.includes('budget') || text.includes('payment') || text.includes('invoice') || text.includes('finance') || text.includes('cost')) {
    category = 'finance';
  } else if (text.includes('code') || text.includes('bug') || text.includes('server') || text.includes('technical') || text.includes('development')) {
    category = 'technical';
  } else if (text.includes('safety') || text.includes('hazard') || text.includes('emergency') || text.includes('security')) {
    category = 'safety';
  }

  // Priority detection
  let priority = inputPriority || 'medium';
  if (text.includes('urgent') || text.includes('asap') || text.includes('critical') || text.includes('emergency')) {
    priority = 'high';
  } else if (text.includes('low') || text.includes('minor') || text.includes('optional')) {
    priority = 'low';
  }

  // Entity extraction
  const extracted_entities = {
    dates: [],
    persons: [],
    locations: []
  };

  // Dates: regex for common date formats
  const dateRegex = /\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}-\d{1,2}-\d{4}\b/g;
  extracted_entities.dates = fullText.match(dateRegex) || [];

  // Persons: extract names after "with", "by", "assign to", "assigned to"
  const personRegex = /(?:with|by|assign(?:ed)?\s+to)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,1})/gi;
  const personMatches = [];
  let match;
  while ((match = personRegex.exec(fullText)) !== null) {
    personMatches.push(match[1]);
  }
  extracted_entities.persons = personMatches;

  // Locations: common location keywords
  const locationKeywords = ['office', 'home', 'warehouse', 'site', 'building', 'room', 'floor', 'campus'];
  extracted_entities.locations = locationKeywords.filter(loc => text.includes(loc));

  // Suggested actions mapping per category
  const suggested_actions = {
    scheduling: ['Schedule meeting', 'Set reminder', 'Send calendar invite', 'Prepare agenda'],
    finance: ['Review budget', 'Process payment', 'Update financial records', 'Generate report'],
    technical: ['Debug issue', 'Deploy fix', 'Update documentation', 'Run tests'],
    safety: ['Conduct safety check', 'Report incident', 'Update safety protocols', 'Train staff'],
    general: ['Review task', 'Assign to team member', 'Update status', 'Add notes']
  };

  return {
    category,
    priority,
    extracted_entities,
    suggested_actions: suggested_actions[category]
  };
};

module.exports = { classifyTask };