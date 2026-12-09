export function getTopics() {
  return topics;
}

export function getTopic(topicId) {
  return topics.find(({ id }) => id === topicId);
}

export function getResource({ resourceId, topicId }) {
  return topics
    .find(({ id }) => id === topicId)
    .resources.find(({ id }) => id === resourceId);
}