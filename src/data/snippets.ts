export const codeSnippets = [
  {
    id: 1,
    language: 'typescript',
    title: 'Array Filter',
    difficulty: 'easy',
    category: 'Arrays',
    code: `const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4, 6]`,
    notes: 'Learn how to filter arrays using arrow functions',
    source: 'MDN Web Docs'
  },
  {
    id: 2,
    language: 'python',
    title: 'List Comprehension',
    difficulty: 'medium',
    category: 'Lists',
    code: `numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers if x % 2 == 0]
print(squares)  # [4, 16]`,
    notes: 'Python-specific way to create lists from existing sequences',
    source: 'Python Documentation'
  },
  {
    id: 3,
    language: 'javascript',
    title: 'Promise Chain',
    difficulty: 'hard',
    category: 'Async',
    code: `fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));`,
    notes: 'Understanding Promise chaining and error handling',
    source: 'JavaScript.info'
  },
  {
    id: 4,
    language: 'rust',
    title: 'Pattern Matching',
    difficulty: 'medium',
    category: 'Control Flow',
    code: `enum Direction { North, South, East, West }

let direction = Direction::North;
match direction {
    Direction::North => println!("Going up!"),
    Direction::South => println!("Going down!"),
    Direction::East => println!("Going right!"),
    Direction::West => println!("Going left!"),
}`,
    notes: 'Rust pattern matching with enums',
    source: 'Rust Book'
  },
  {
    id: 5,
    language: 'go',
    title: 'Goroutine',
    difficulty: 'hard',
    category: 'Concurrency',
    code: `func main() {
    ch := make(chan string)
    go func() {
        ch <- "Hello from goroutine!"
    }()
    msg := <-ch
    fmt.Println(msg)
}`,
    notes: 'Concurrent programming with goroutines and channels',
    source: 'Go by Example'
  },
  {
    id: 6,
    language: 'kotlin',
    title: 'Data Class',
    difficulty: 'easy',
    category: 'Classes',
    code: `data class User(
    val name: String,
    val age: Int,
    val email: String
)

val user = User("John", 30, "john@example.com")
println(user.name) // John`,
    notes: 'Kotlin data classes for holding data',
    source: 'Kotlin Documentation'
  },
  {
    id: 7,
    language: 'swift',
    title: 'Optional Binding',
    difficulty: 'medium',
    category: 'Optionals',
    code: `let possibleNumber = "123"
if let number = Int(possibleNumber) {
    print("The string \\"\\(possibleNumber)\\" has an integer value of \\(number)")
} else {
    print("The string \\"\\(possibleNumber)\\" could not be converted to an integer")
}`,
    notes: 'Safe handling of optional values in Swift',
    source: 'Swift Documentation'
  },
  {
    id: 8,
    language: 'csharp',
    title: 'LINQ Query',
    difficulty: 'medium',
    category: 'LINQ',
    code: `var numbers = new List<int> { 1, 2, 3, 4, 5 };
var evenNumbers = from num in numbers
                 where num % 2 == 0
                 select num;
foreach (var num in evenNumbers) {
    Console.WriteLine(num);
}`,
    notes: 'Query syntax in LINQ for data manipulation',
    source: 'Microsoft Docs'
  },
  {
    id: 9,
    language: 'java',
    title: 'Stream Operations',
    difficulty: 'hard',
    category: 'Streams',
    code: `List<String> names = Arrays.asList("John", "Jane", "Bob");
names.stream()
     .filter(name -> name.startsWith("J"))
     .map(String::toUpperCase)
     .forEach(System.out::println);`,
    notes: 'Modern Java stream operations for collection processing',
    source: 'Java Documentation'
  },
  {
    id: 10,
    language: 'ruby',
    title: 'Block Yield',
    difficulty: 'medium',
    category: 'Blocks',
    code: `def greet
  puts "Before greeting"
  yield if block_given?
  puts "After greeting"
end

greet { puts "Hello, world!" }`,
    notes: 'Understanding Ruby blocks and yield keyword',
    source: 'Ruby Documentation'
  }
] as const;