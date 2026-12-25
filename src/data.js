import Thumbnail1 from "./assets/blog1.jpg";
import Thumbnail2 from "./assets/blog2.jpg";
import Thumbnail3 from "./assets/blog3.jpg";
import Thumbnail4 from "./assets/blog4.jpg";
import Thumbnail5 from "./assets/blog5.jpg";

const dummyPosts = [
  {
    id: "1",
    thumbnail: Thumbnail1,
    category: "education",
    title: "Getting Started with Distributed Systems",
    description: "A practical overview of replication, consensus, and fault tolerance in modern backends.",
    authorId: 3,
  },
  {
    id: "2",
    thumbnail: Thumbnail2,
    category: "business",
    title: "Designing Accessible UI Components",
    description: "Patterns for keyboard navigation, focus management, and semantic contrast ratios.",
    authorId: 1,
  },
  {
    id: "3",
    thumbnail: Thumbnail3,
    category: "weather",
    title: "SQL Indexing Without the Guesswork",
    description: "How B-trees, composite keys, and query plans affect read and write throughput.",
    authorId: 4,
  },
  {
    id: "4",
    thumbnail: Thumbnail4,
    category: "entertainment",
    title: "Practical Rate Limiting Strategies",
    description: "Comparing token bucket, leaky bucket, and sliding window algorithms at the edge.",
    authorId: 2,
  },
  {
    id: "5",
    thumbnail: Thumbnail5,
    category: "uncategorised",
    title: "Type-Safe API Contracts in Practice",
    description: "Keeping frontend clients, backend handlers, and validation schemas in sync.",
    authorId: 6,
  },
];

export default dummyPosts;
