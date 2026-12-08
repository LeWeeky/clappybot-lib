export default `import { AMigration } from "clappybot/database";

export default class {{className}} extends AMigration {
  static target = "{{target}}";

  static async up() {
    // Write your migration here
  }

  static async down() {
    // Write your rollback here (optional but recommended)
  }
}
`;