export function hello(name?: string): string {
  return name ? `Hello, ${name}!` : "Hello, World!";
}
