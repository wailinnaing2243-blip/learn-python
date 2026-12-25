export const lessons = [
  [
    "Hello, Python!",
    "Write and run your first Python program.",
    5,
    "👋",
    "Python reads instructions from top to bottom. The print() function displays whatever you put inside its parentheses. Wrap text in matching quotes so Python knows where the message starts and ends.",
    "print('Hello, world!')",
    "Change the greeting to say Hello, Python! Keep the comma and exclamation mark.",
    "Hello, Python!",
    "Replace world with Python inside the quotes.",
    "print('Hello, Python!')",
  ],
  [
    "Variables & data types",
    "Store information using names, numbers, and text.",
    8,
    "📦",
    "Use = to give a value a name. Text is called a string and uses quotes. A whole number is an integer and needs no quotes. When you print several values separated by commas, Python adds spaces between them.",
    "name = 'Sam'\npoints = 3\nprint(name, points)",
    "Set name to Mia and points to 10. Print both variables on one line.",
    "Mia 10",
    "Keep quotes around Mia. Leave 10 unquoted.",
    "name = 'Mia'\npoints = 10\nprint(name, points)",
  ],
  [
    "Numbers & operators",
    "Calculate with Python’s arithmetic operators.",
    8,
    "🧮",
    "Use + to add, - to subtract, * to multiply and / to divide. Multiplication happens before addition. Use parentheses to do an addition first.",
    "price = 4\ncount = 3\nprint(price * count)",
    "Buy three items at 4 each and add a delivery fee of 2. Print the total.",
    "14",
    "Add 2 after multiplying price by count.",
    "price = 4\ncount = 3\nprint(price * count + 2)",
  ],
  [
    "Working with strings",
    "Combine text and format messages.",
    8,
    "💬",
    "A string can contain spaces and punctuation. Join strings with + or repeat them with *. A space between two words must be included in the text.",
    "word = 'Go'\nprint(word + '!')",
    "Use word twice to print Go Go! with a space in the middle.",
    "Go Go!",
    "Join word, a quoted space, word again and an exclamation mark.",
    "word = 'Go'\nprint(word + ' ' + word + '!')",
  ],
  [
    "Making decisions",
    "Choose what runs with if and else.",
    10,
    "🚦",
    "A comparison like score >= 5 is True when score is at least 5. Python runs the indented lines under if when the comparison is true. Otherwise it runs the lines under else. End each condition line with a colon.",
    "score = 4\nif score >= 5:\n    print('Pass')\nelse:\n    print('Retry')",
    "Keep the pass mark at 5. Set the score to the smallest whole number that passes.",
    "Pass",
    "The equals sign in >= includes the boundary.",
    "score = 5\nif score >= 5:\n    print('Pass')\nelse:\n    print('Retry')",
  ],
  [
    "Lists",
    "Keep related values in order and access each item.",
    9,
    "🍎",
    "Put items in square brackets and separate them with commas. Python counts positions from zero. Use items[0] for the first item and items[-1] for the last. The append method adds an item at the end.",
    "fruit = ['apple', 'pear']\nprint(fruit[0])",
    "Append kiwi to fruit. Print the second fruit and the last fruit on the same line.",
    "pear kiwi",
    "Use fruit.append('kiwi') and print positions 1 and -1.",
    "fruit = ['apple', 'pear']\nfruit.append('kiwi')\nprint(fruit[1], fruit[-1])",
  ],
  [
    "For loops",
    "Repeat an action for each item in a sequence.",
    10,
    "🔁",
    "A for loop takes one value at a time from a sequence. The indented code runs once per value. range(1, 4) starts at 1 and stops just before 4.",
    "for n in range(1, 4):\n    print(n)",
    "Print the squares of 1 through 4, each on a new line.",
    "1\n4\n9\n16",
    "Stop at 5 and multiply n by itself inside print().",
    "for n in range(1, 5):\n    print(n * n)",
  ],
  [
    "While loops",
    "Keep going until a condition changes.",
    10,
    "⏳",
    "A while loop checks its condition before every pass. The line n -= 1 subtracts one and saves the result in n. Without this update, n would stay positive and the loop would run forever.",
    "n = 2\nwhile n > 0:\n    print(n)\n    n -= 1",
    "Count down from 3 to 1. After the loop, print Go! on its own line.",
    "3\n2\n1\nGo!",
    "Start n at 3. Align the last print with while so it runs only once.",
    "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint('Go!')",
  ],
  [
    "Functions",
    "Define reusable instructions with inputs and results.",
    12,
    "⚙️",
    "Use def to name a function. The parameter x stands for the value you pass in. A return statement sends a result back to the caller. Printing that result is a separate step.",
    "def double(x):\n    return x * 2\n\nprint(double(4))",
    "Rename the function triple and make it return three times its input. Call it with 4 and print the result.",
    "12",
    "Change both uses of double. Multiply by 3 in the return line.",
    "def triple(x):\n    return x * 3\n\nprint(triple(4))",
  ],
  [
    "Dictionaries",
    "Look up and update values by name.",
    10,
    "📖",
    "A dictionary pairs keys with values inside curly braces. Each colon connects a key to a value. Use square brackets to read or assign the value for a key.",
    "bag = {'coins': 5, 'keys': 1}\nprint(bag['coins'])",
    "Collect 3 more coins using += and print the updated coin count.",
    "8",
    "Update bag['coins'] before printing it.",
    "bag = {'coins': 5, 'keys': 1}\nbag['coins'] += 3\nprint(bag['coins'])",
  ],
  [
    "Handling errors",
    "Recover when a conversion fails.",
    10,
    "🛠️",
    "int() converts text such as '7' to a whole number. For text like 'seven', it raises ValueError. Put the conversion inside try and use except ValueError to handle that specific problem.",
    "text = '7'\ntry:\n    print(int(text))\nexcept ValueError:\n    print('Invalid')",
    "Change text to seven and make the error handler print Use digits instead.",
    "Use digits",
    "Quote the word seven and edit the message under except.",
    "text = 'seven'\ntry:\n    print(int(text))\nexcept ValueError:\n    print('Use digits')",
  ],
  [
    "Project: Trail tracker",
    "Build a program that totals a week’s hikes.",
    15,
    "🏔️",
    "Combine a list, a loop and a decision. Start a running total at zero. Add each distance inside the loop. After the loop, compare the total to your goal and report the result.",
    "hikes = [2, 5, 3, 4]\ngoal = 14\ntotal = 0\nfor km in hikes:\n    total += km\nprint(total)",
    "Print the total followed by km. On a new line print Goal reached! if total is at least goal, or Keep hiking! otherwise. Test a higher goal too, then restore 14.",
    "14 km\nGoal reached!",
    "Use print(total, 'km') after the loop, followed by if total >= goal: and an else branch.",
    "hikes = [2, 5, 3, 4]\ngoal = 14\ntotal = 0\nfor km in hikes:\n    total += km\nprint(total, 'km')\nif total >= goal:\n    print('Goal reached!')\nelse:\n    print('Keep hiking!')",
  ],
];

// Each lab includes a working starting point, an example call and additional cases.
function lab(
  title,
  desc,
  minutes,
  icon,
  learn,
  task,
  hint,
  signature,
  start,
  answer,
  call,
  target,
  checks,
  extension = "",
) {
  const program = (body) =>
    "def " +
    signature +
    ":\n    " +
    body.split("\n").join("\n    ") +
    "\n\nprint(" +
    call +
    ")";
  lessons.push([
    title,
    desc,
    minutes,
    icon,
    learn,
    program(start),
    task,
    target,
    hint,
    program(answer),
    checks,
    extension,
  ]);
}
lab(
  "Clean customer names",
  "Standardize names from a messy sign-up form.",
  10,
  "🧹",
  'An import may contain extra spaces or tabs. split() without an argument breaks text into words and ignores repeated whitespace. The separator in " ".join(words) puts one space between words. Use title() for these sample labels. Real names may use different capitalization, so keep the original spelling on file.',
  "Return a title-cased label with single spaces. Return Guest if no words remain.",
  "Save the joined text in a variable. An empty string is false in an if statement.",
  "label(raw)",
  "return raw.strip()",
  `name = " ".join(raw.split())
if not name:
    return "Guest"
return name.title()`,
  'label("  mia    CHEN  ")',
  "Mia Chen",
  ['label("  ") == "Guest"', 'label("aLI   lee") == "Ali Lee"'],
);
lab(
  "Validate order quantities",
  "Reject invalid entries before updating an order.",
  12,
  "🛒",
  "Form values arrive as text. int() accepts a whole number with surrounding spaces but raises ValueError on an empty field or decimal. Catch just that error. A chained comparison checks both limits, including the endpoints.",
  "Return an integer from 1 through 50. Return 0 for malformed text or out-of-range quantities.",
  "Put int(text) inside try. After except ValueError, check 1 <= n <= 50.",
  "quantity(text)",
  "return text",
  `try:
    n = int(text)
except ValueError:
    return 0
if 1 <= n <= 50:
    return n
return 0`,
  'quantity("51")',
  "0",
  [
    'quantity(" 1 ") == 1',
    'quantity("50") == 50',
    'quantity("2.5") == 0',
    'quantity("-1") == 0',
    'quantity("") == 0',
  ],
);
lab(
  "Remove duplicate tickets",
  "Use a set to keep only the first occurrence of each ID.",
  12,
  "🎫",
  "Two inboxes may report the same ticket. A set stores unique values and supports quick membership checks. Start with seen = set() and use seen.add(ticket) as each new ID arrives. Keep a separate list for the original order.",
  "Return a list of unique ticket IDs in their first-seen order. Leave the input list unchanged.",
  "Inside the loop, append a ticket only if ticket not in seen. Add it to seen in the same block.",
  "unique(ids)",
  "return ids",
  `seen = set()
result = []
for ticket in ids:
    if ticket not in seen:
        seen.add(ticket)
        result.append(ticket)
return result`,
  "unique([8, 3, 8, 2, 3])",
  "[8, 3, 2]",
  ["unique([]) == []", "unique([5, 5, 1]) == [5, 1]"],
);
lab(
  "Find delayed deliveries",
  "Filter a batch of orders with a list comprehension.",
  12,
  "🚚",
  'Each record is a pair such as ("A", 5). The first value identifies an order and the second counts days in transit. Unpack the pair with for code, days in orders. A list comprehension builds a list using [value for value in items if condition].',
  "Return the codes of orders that have been in transit longer than limit days. Keep their original order. An order exactly at the limit is on time.",
  "Use code before for and days > limit after if.",
  "late(orders, limit)",
  "return [code for code, days in orders]",
  "return [code for code, days in orders if days > limit]",
  'late([("A", 5), ("B", 2), ("C", 4)], 4)',
  "['A']",
  [
    "late([], 2) == []",
    'late([("B", 2), ("C", 1), ("A", 3)], 1) == ["B", "A"]',
  ],
);
lab(
  "Summarize support requests",
  "Count incoming tickets by category.",
  12,
  "📊",
  "Use a dictionary as a frequency table. Reading counts[key] fails if the category is new. counts.get(key, 0) returns zero in that case. Add one and assign the new value back to the key.",
  "Return a dictionary with the number of tickets for each category. Count repeated categories separately.",
  "Replace the fixed 1 with the previous count plus one.",
  "counts(tags)",
  "result = {}\nfor tag in tags:\n    result[tag] = 1\nreturn result",
  "result = {}\nfor tag in tags:\n    result[tag] = result.get(tag, 0) + 1\nreturn result",
  'counts(["login", "order", "login"])',
  "{'login': 2, 'order': 1}",
  ["counts([]) == {}", 'counts(["a", "a", "a"]) == {"a": 3}'],
);
lab(
  "Rank popular products",
  "Sort records and handle ties consistently.",
  15,
  "🏆",
  "Python compares tuples from left to right. sorted() puts smaller values first. To rank by highest sales and then alphabetically, build pairs of negative sales and product names. A slice like rows[:2] takes at most two items.",
  "Return up to two best-selling names. Put the alphabetically earlier name first when sales tie.",
  "Sort [(-sales, name) for name, sales in items], then extract the names from the first two pairs.",
  "leaders(items)",
  "return [name for name, sales in items]",
  `ranked = sorted([(-sales, name) for name, sales in items])
return [name for score, name in ranked[:2]]`,
  'leaders([("Tea", 7), ("Rice", 4), ("Bread", 7)])',
  "['Bread', 'Tea']",
  [
    "leaders([]) == []",
    'leaders([("Z", 9), ("A", 2), ("B", 5)]) == ["Z", "B"]',
    'leaders([("A", 1)]) == ["A"]',
  ],
);
lab(
  "Read a stock export",
  "Turn a simple table of text into a stock total.",
  15,
  "📋",
  "A warehouse sends one header row and then product and quantity pairs. splitlines() handles line endings. [1:] skips the header. Split each nonempty line at the comma and convert the quantity to an integer. This sample has no quoted fields. For general CSV files, use the csv module in desktop Python.",
  "Add the quantities in all nonblank data rows. Assume each contains a product and a whole number.",
  'Skip empty lines with if line.strip(). Unpack name, units = line.split(",").',
  "stock(text)",
  "return len(text.splitlines())",
  `total = 0
for line in text.splitlines()[1:]:
    if line.strip():
        name, units = line.split(",")
        total += int(units)
return total`,
  'stock("item,units\\nPen,12\\nBook,7")',
  "19",
  ['stock("item,units") == 0', 'stock("item,units\\nA,2\\n\\nB,8") == 10'],
  `# Desktop Python 3. Save as stock.py beside stock.csv.
# Give stock.csv the header item,units and at least one data row.
import csv
with open("stock.csv", encoding="utf-8-sig", newline="") as source:
    rows = csv.DictReader(source)
    print(sum(int(row["units"]) for row in rows))`,
);
lab(
  "Read an API response",
  "Handle missing fields in nested data.",
  15,
  "📡",
  'An API lets programs exchange data. A decoded JSON object becomes a Python dictionary and an array becomes a list. The editor starts with a decoded sample so you can work offline. response.get("items", []) supplies an empty list when the key is missing.',
  "Return a list of names for active accounts only. Skip records with a missing or false active flag. Use Unknown for an active account without a name.",
  'Loop over response.get("items", []). Check row.get("active") before appending row.get("name", "Unknown").',
  "active(response)",
  'return response.get("items", [])',
  `result = []
for row in response.get("items", []):
    if row.get("active"):
        result.append(row.get("name", "Unknown"))
return result`,
  'active({"items": [{"name": "Jo", "active": True}, {"name": "Kai"}]})',
  "['Jo']",
  [
    "active({}) == []",
    'active({"items": [{"active": True}, {"active": False}]}) == ["Unknown"]',
  ],
  `# Desktop Python 3. Paste this below your active function.
import json
raw = '{"items":[{"name":"Jo","active":true}]}'
data = json.loads(raw)
print(active(data))`,
);
lab(
  "Inspect application logs",
  "Extract error messages for a daily report.",
  15,
  "🔎",
  'Logs are easier to scan when you separate the severity from the message. startswith("ERROR:") tests the exact prefix. split(":", 1) splits at the first colon only, so the message can contain more colons.',
  "Return the trimmed messages from ERROR: lines only, in order. Keep internal punctuation.",
  'Use line.split(":", 1)[1].strip() after testing the prefix.',
  "errors(lines)",
  "return lines",
  `messages = []
for line in lines:
    if line.startswith("ERROR:"):
        messages.append(line.split(":", 1)[1].strip())
return messages`,
  'errors(["INFO: ready", "ERROR: disk full"])',
  "['disk full']",
  [
    'errors(["WARN: ERROR: old"]) == []',
    'errors(["ERROR: job: 4 ", "ERROR:x"]) == ["job: 4", "x"]',
  ],
);
lab(
  "Plan file renames",
  "Preview consistent filenames before changing files.",
  15,
  "📁",
  'A dry run shows what would change without touching files. strip() removes outer whitespace, lower() normalizes case and replace(" ", "_") swaps spaces for underscores. Two different names may collapse to one destination, so check for duplicates first.',
  "Return normalized names in order. If two destinations are identical, return an empty list to stop the batch.",
  "Compare len(set(names)) with len(names) after transforming each string.",
  "plan(files)",
  "return [f.lower() for f in files]",
  `names = [f.strip().lower().replace(" ", "_") for f in files]
if len(set(names)) != len(names):
    return []
return names`,
  'plan([" May Report.TXT ", "June Report.TXT"])',
  "['may_report.txt', 'june_report.txt']",
  ['plan(["A B", "a_b"]) == []', 'plan(["Test.PDF"]) == ["test.pdf"]'],
  `# Desktop Python 3. Paste below plan and run in a sample folder.
# Only lists names. No files are modified.
from pathlib import Path
files = sorted(p.name for p in Path(".").iterdir() if p.is_file())
names = plan(files)
if files and not names:
    print("Duplicate destination")
for old, new in zip(files, names):
    print(old, "=>", new)`,
);
lab(
  "Pack shipments with math",
  "Use a standard library module for capacity planning.",
  10,
  "📦",
  "import math makes Python’s math tools available. math.ceil rounds up to the nearest whole number. Even one leftover item needs a box. Importing inside a function keeps the name local to that function.",
  "Return the minimum number of boxes for a nonnegative item count and a positive capacity. Return 0 when there are no items.",
  "Divide first with / and pass the result to math.ceil().",
  "boxes(items, capacity)",
  "return items // capacity",
  "import math\nreturn math.ceil(items / capacity)",
  "boxes(25, 12)",
  "3",
  ["boxes(0, 8) == 0", "boxes(12, 6) == 2", "boxes(2, 7) == 1"],
);
lab(
  "Track inventory with a class",
  "Keep stock and sale rules together in one object.",
  20,
  "🏪",
  "A class describes objects with their own state. __init__ sets the starting stock. self refers to one particular product. Calling item.sell(2) runs the sell method with that item as self. A rejected sale must leave stock unchanged.",
  "Implement sell. Accept only positive quantities up to the current stock. Subtract accepted quantities and return True. Return False for rejected sales.",
  "Check units <= 0 or units > self.stock before subtracting. Test two sales in succession.",
  "checkout(stock, orders)",
  "return stock",
  `item = Product(stock)
for units in orders:
    item.sell(units)
return item.stock`,
  "checkout(8, [3, 9, 2])",
  "3",
  [
    "checkout(4, [4, 1]) == 0",
    "checkout(3, [-2, 0, 5]) == 3",
    "Product(1).sell(1) == True",
    "Product(1).sell(2) == False",
  ],
);
{
  const row = lessons[lessons.length - 1];
  const cls =
    "class Product:\n    def __init__(self, stock):\n        self.stock = stock\n\n    def sell(self, units):\n        ";
  const driver = row[9];
  row[5] = cls + "return False\n\n" + driver;
  row[9] =
    cls +
    "if units <= 0 or units > self.stock:\n            return False\n        self.stock -= units\n        return True\n\n" +
    driver;
}
lab(
  "Debug an average",
  "Find a calculation bug and handle missing readings.",
  15,
  "🌡️",
  "A sensor reports None when offline. Filtering with if value drops valid zeros too. Use is not None instead. Check the denominator before dividing. Trace the sample by hand to see why zero changes the average.",
  "Fix the function to average all valid readings, including zero. Return None when no valid reading exists.",
  "Test [0, 10] and [None] separately. Use sum(valid) / len(valid) only when valid contains readings.",
  "average(values)",
  "valid = [v for v in values if v]\nif not valid:\n    return None\nreturn sum(valid) / len(valid)",
  "valid = [v for v in values if v is not None]\nif not valid:\n    return None\nreturn sum(valid) / len(valid)",
  "average([0, None, 10])",
  "5.0",
  [
    "average([None]) is None",
    "average([]) is None",
    "average([0]) == 0",
    "average([-3, 2]) == -0.5",
  ],
);
lab(
  "Write regression tests",
  "Catch a shipping rule that fails at the boundary.",
  15,
  "🧪",
  "An assertion checks a condition and raises AssertionError when it fails. A regression test guards against a fixed bug coming back. Here shipping costs 5 below 50 and is free at 50 or above. Pass the shipping function into a test function so the same checks can run against different implementations.",
  "Write assertions inside verify for totals 49, 50 and 51. Return True at the end. The grader also tries three broken implementations.",
  "Start with assert shipping(49) == 5. Check both 50 and 51 against zero.",
  "verify(shipping)",
  "return False",
  "assert shipping(49) == 5\nassert shipping(50) == 0\nassert shipping(51) == 0\nreturn True",
  "verify(fee)",
  "True",
  ["verify(fee) == True", ...[49, 50, 51].map((n) => "caught(" + n + ")")],
);
{
  const row = lessons[lessons.length - 1];
  for (const k of [5, 9])
    row[k] = "def fee(total):\n    return 0 if total >= 50 else 5\n\n" + row[k];
  row[12] =
    "def caught(n):\n    def broken(total):\n        return 99 if total == n else fee(total)\n    try:\n        verify(broken)\n    except AssertionError:\n        return True\n    return False";
}
lab(
  "Project: Shift report",
  "Calculate hours across midnight and deduct breaks.",
  22,
  "🕒",
  "Convert each 24-hour time to minutes since midnight. Multiply hours by 60 and add minutes. For an overnight shift, add 1,440 minutes to the end time if it is earlier than the start. Equal times mean zero hours in this exercise.",
  "Return worked minutes after subtracting an unpaid break. Never return a negative value. Assume valid HH:MM times and a nonnegative break.",
  'Write a minutes function using h, m = text.split(":"). Use max(0, duration - pause) for the result.',
  "worked(start, end, pause)",
  "return 0",
  `def minutes(text):
    h, m = text.split(":")
    return int(h) * 60 + int(m)
duration = minutes(end) - minutes(start)
if duration < 0:
    duration += 1440
return max(0, duration - pause)`,
  'worked("22:30", "06:15", 30)',
  "435",
  [
    'worked("09:00", "17:00", 60) == 420',
    'worked("12:00", "12:05", 10) == 0',
    'worked("23:59", "00:01", 0) == 2',
  ],
);
lab(
  "Project: Restock planner",
  "Combine sales, inventory and exceptions into a purchase list.",
  25,
  "📝",
  "A shop wants five units of every tracked item after today’s sales. stock maps names to starting quantities. sales contains pairs of product and units sold. Work on stock.copy() so the original record stays available for auditing. A negative balance represents backorders.",
  "Subtract every sale for tracked products. Ignore unknown products. Return a dictionary of products below the supplied minimum and how many units to buy for each. Omit products already at or above the minimum.",
  "Use two loops. Update balances in the first. In the second, loop over balances.items() and compute minimum minus remaining units.",
  "restock(stock, sales, minimum)",
  "return stock.copy()",
  `balances = stock.copy()
for name, units in sales:
    if name in balances:
        balances[name] -= units
buy = {}
for name, left in balances.items():
    if left < minimum:
        buy[name] = minimum - left
return buy`,
  'restock({"Tea": 8, "Milk": 6}, [("Tea", 2), ("Tea", 3)], 5)',
  "{'Tea': 2}",
  [
    'restock({"A": 2}, [("X", 7)], 2) == {}',
    'restock({"B": 1}, [("B", 3)], 4) == {"B": 6}',
    'restock({"A": 0, "B": 3}, [], 5) == {"A": 5, "B": 2}',
    "preserves_stock()",
  ],
);
lessons[lessons.length - 1][12] =
  'def preserves_stock():\n    before = {"A": 3}\n    restock(before, [("A", 2)], 1)\n    return before == {"A": 3}';

lab(
  "Rolling averages",
  "ရွေ့လျားပျမ်းမျှ တွက်ခြင်း",
  25,
  "🧩",
  "အချိန်လိုက် data မှာ နောက်ဆုံး k ကြိမ်ရဲ့ ပျမ်းမျှကို ကြည့်ရင် ခဏတာ အတက်အကျရဲ့ သက်ရောက်မှု နည်းသွားတယ်။ Window အသစ်အတွက် ရှေ့ဆုံးတန်ဖိုးကို နုတ်ပြီး အသစ်ဝင်တဲ့ တန်ဖိုးကို ပေါင်းပါ။",
  "အရှည် k ရှိတဲ့ ဆက်တိုက်အုပ်စုတိုင်းရဲ့ ပျမ်းမျှကို အစဉ်လိုက် ပြန်ပါ။ k က 1 အောက် ဒါမှမဟုတ် စာရင်းထက် ကြီးရင် [] ပြန်ပါ။",
  "ပထမ k ခုကို sum သုံးပြီး နောက်တစ်လှမ်းစီအတွက် values[i-k] ကို နုတ်ပါ။",
  "rolling(values, k)",
  "pass",
  "if k < 1 or k > len(values):\n    return []\ntotal = sum(values[:k])\nresult = [total / k]\nfor i in range(k, len(values)):\n    total += values[i] - values[i-k]\n    result.append(total / k)\nreturn result",
  "rolling([2,4,8],2)",
  "[3.0, 6.0]",
  [
    "rolling([],2)==[]",
    "rolling([1,2],0)==[]",
    "rolling([-2,2,4],2)==[0,3]",
    "rolling([2],1)==[2]",
  ],
);
lab(
  "Balanced brackets",
  "ကွင်းဖွင့်ပိတ် မှန်မမှန် စစ်ခြင်း",
  25,
  "🧩",
  "နောက်ဆုံးဖွင့်တဲ့ ကွင်းကို အရင်ပိတ်ရလို့ stack သုံးရတယ်။ ကွင်းအရေအတွက် တူရုံနဲ့ မလုံလောက်ဘူး။ ([)] မှာ ပိတ်တဲ့ အစဉ် မှားနေတယ်။",
  "()၊ [] နဲ့ {} ကွင်းတွေ အစုံလိုက် မှန်ရင် True ပြန်ပါ။ တခြား စာလုံးတွေကို ကျော်ပါ။",
  "ကွင်းပိတ်တစ်ခုစီနဲ့ သက်ဆိုင်တဲ့ ကွင်းဖွင့်ကို dictionary ထဲ သိမ်းပါ။ pop မလုပ်ခင် stack ဗလာဖြစ်မဖြစ် စစ်ပါ။",
  "balanced(text)",
  "pass",
  "stack = []\npairs = {')':'(', ']':'[', '}':'{'}\nfor c in text:\n    if c in '([{':\n        stack.append(c)\n    elif c in pairs:\n        if not stack or stack.pop() != pairs[c]:\n            return False\nreturn not stack",
  'balanced("a[(b+c)]")',
  "True",
  [
    'not balanced("([)]")',
    'not balanced("]")',
    'balanced("{}[]")',
    'not balanced("(a")',
  ],
);
lab(
  "Binary search",
  "ပထမဆုံး ကိုက်ညီတဲ့နေရာ ရှာခြင်း",
  25,
  "🧩",
  "စီပြီးသား စာရင်းမှာ အလယ်တန်ဖိုးကို ကြည့်ပြီး ရှာရမယ့်အပိုင်းကို ထက်ဝက်စီ လျှော့နိုင်တယ်။ တန်ဖိုးတူတာတွေ ပါရင် ဘယ်ဘက်အစွန်းကို ဆက်ရှာပါ။",
  "target ထက်ကြီး ဒါမှမဟုတ် တူတဲ့ ပထမ index ကို ပြန်ပါ။ မရှိရင် စာရင်းအရှည် ပြန်ပါ။",
  "lo ကို 0၊ hi ကို len(nums) ထားပါ။ nums[mid] က target ထက်ငယ်မှ lo ကို mid + 1 ရွှေ့ပါ။",
  "lower(nums, target)",
  "pass",
  "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo",
  "lower([1,3,3,7],3)",
  "1",
  [
    "lower([],4)==0",
    "lower([1,3],4)==2",
    "lower([2,3],1)==0",
    "lower([2,3,5],4)==2",
  ],
);
lab(
  "Recursive flattening",
  "အထပ်ထပ်ပါတဲ့ စာရင်းတွေ ဖြန့်ခြင်း",
  25,
  "🧩",
  "List ထဲမှာ နောက်ထပ် list ပါရင် အဲဒီ list အတွက်လည်း အတူတူပဲ လုပ်ရတယ်။ ကိန်းဂဏန်းကို တွေ့တဲ့အချိန်မှာ ထပ်ခေါ်ဖို့ မလိုတော့ဘူး။",
  "ကိန်းပြည့်နဲ့ list တွေပဲ ပါတဲ့ စာရင်းကို အစဉ်မပျက် တစ်ထပ်တည်း ပြန်ပေးပါ။",
  "list ဖြစ်ရင် extend နဲ့ ပေါင်းပြီး ကိန်းဂဏန်းဆိုရင် append လုပ်ပါ။",
  "flatten(rows)",
  "pass",
  "out = []\nfor item in rows:\n    if isinstance(item, list):\n        out.extend(flatten(item))\n    else:\n        out.append(item)\nreturn out",
  "flatten([1,[2,[3]],4])",
  "[1, 2, 3, 4]",
  [
    "flatten([[],[]])==[]",
    "flatten([[[0]],-1])==[0,-1]",
    "flatten([1,1])==[1,1]",
  ],
);
lab(
  "Schedule merging",
  "ထပ်နေတဲ့ အချိန်တွေ ပေါင်းခြင်း",
  25,
  "🧩",
  "အစချိန်နဲ့ စီပြီးမှ အရင်ရလဒ်ရဲ့ နောက်ဆုံးအဆုံးချိန်ကို စစ်ပါ။ အပိုင်းတစ်ခုက တခြားအပိုင်းထဲ လုံးဝဝင်နေရင် အဆုံးချိန်ကို အတိုမလုပ်မိဖို့ max လိုတယ်။",
  "ထပ်နေတဲ့ သို့မဟုတ် အစွန်းချင်းထိတဲ့ [start,end] အချိန်တွေကို ပေါင်းပြီး အစဉ်လိုက် ပြန်ပေးပါ။",
  "sorted(slots) သုံးပြီး ရလဒ်ထဲကို [start,end] အသစ် ထည့်ပါ။",
  "merge(slots)",
  "pass",
  "out = []\nfor start, end in sorted(slots):\n    if out and start <= out[-1][1]:\n        out[-1][1] = max(out[-1][1], end)\n    else:\n        out.append([start, end])\nreturn out",
  "merge([[3,6],[1,3],[8,9]])",
  "[[1, 6], [8, 9]]",
  [
    "merge([])==[]",
    "merge([[2,6],[3,4]])==[[2,6]]",
    "merge([[4,8],[1,2]])==[[1,2],[4,8]]",
  ],
);
lab(
  "Shortest route",
  "အဆင့်အနည်းဆုံး လမ်းကြောင်း ရှာခြင်း",
  25,
  "🧩",
  "လမ်းတစ်ဆင့်စီရဲ့ ကုန်ကျစရိတ် တူရင် Breadth-first search က အနီးဆုံးကို အရင်တွေ့တယ်။ ရောက်ပြီးသားနေရာတွေကို မှတ်ထားမှ စက်ဝိုင်းပတ်မနေမှာပါ။",
  "graph မှာ start ကနေ end ထိ အနည်းဆုံး အဆင့်ကို ပြန်ပါ။ လမ်းမရှိရင် -1၊ အစနဲ့အဆုံး တူရင် 0 ပြန်ပါ။",
  "Queue ထဲမှာ နေရာနဲ့ အဆင့်ကို အတွဲလိုက် သိမ်းပါ။ နောက်ထပ်နေရာကို ထည့်တဲ့အခါ အဆင့် 1 တိုးပါ။",
  "distance(graph, start, end)",
  "pass",
  "queue = [(start, 0)]\nseen = {start}\ni = 0\nwhile i < len(queue):\n    place, steps = queue[i]\n    i += 1\n    if place == end:\n        return steps\n    for nxt in graph.get(place, []):\n        if nxt not in seen:\n            seen.add(nxt)\n            queue.append((nxt, steps + 1))\nreturn -1",
  'distance({"A":["B"],"B":["C"]},"A","C")',
  "2",
  [
    'distance({},"a","a")==0',
    'distance({"a":["b"],"b":["a"]},"a","c")==-1',
    'distance({"a":["b","c"],"b":["c"]},"a","c")==1',
  ],
);
lab(
  "Dynamic programming",
  "အနည်းဆုံး ဒင်္ဂါးအရေအတွက် တွက်ခြင်း",
  25,
  "🧩",
  "အကြီးဆုံးဒင်္ဂါးကို အရင်ယူတာ အမြဲမမှန်ပါဘူး။ 1၊ 3၊ 4 ထဲက 6 ဖြစ်အောင် 3 နှစ်ခုနဲ့ ရတယ်။ တန်ဖိုးငယ်တွေရဲ့ အကောင်းဆုံးအဖြေတွေကို သိမ်းပြီး ပိုကြီးတဲ့ တန်ဖိုးတွက်ဖို့ ပြန်သုံးပါ။",
  "အပေါင်းကိန်းပြည့် ဒင်္ဂါးတန်ဖိုးတွေကို အကြိမ်ကြိမ် သုံးနိုင်ပါတယ်။ amount အတိအကျ ရဖို့ အနည်းဆုံး အရေအတွက် ပြန်ပါ။ မရရင် -1 ပြန်ပါ။",
  "dp[0] ကို 0 ထားပါ။ coin ကို သုံးရင် dp[n-coin] + 1 ဖြစ်မယ်။",
  "coins(values, amount)",
  "pass",
  "dp = [0] + [amount + 1] * amount\nfor n in range(1, amount + 1):\n    for v in values:\n        if v <= n:\n            dp[n] = min(dp[n], dp[n-v] + 1)\nreturn dp[amount] if dp[amount] <= amount else -1",
  "coins([1,3,4],6)",
  "2",
  ["coins([2],3)==-1", "coins([],0)==0", "coins([2,5],11)==4"],
);
lab(
  "Project: Ledger reconciliation",
  "ငွေလွှဲစာရင်း ညှိခြင်း",
  25,
  "🧩",
  "အရောင်းစနစ်က transaction တစ်ခုကို နှစ်ခါပို့လာရင် လက်ကျန်ငွေကို တစ်ခါပဲ ပြောင်းရမယ်။ အကောင့်အလိုက် စုပြီးမှ အစီရင်ခံစာ ထုတ်ပါ။",
  "အတန်းတစ်ခုမှာ (id, account, amount) ပါတယ်။ id တူရင် ပထမတစ်ခုသာ ယူပါ။ လက်ကျန် 0 ဖြစ်တဲ့ အကောင့်ကို ဖယ်ပြီး [account,total] အတွဲတွေကို အမည်အစဉ်လိုက် ပြန်ပါ။",
  "id အတွက် set၊ လက်ကျန်အတွက် dictionary သုံးပါ။ အနုတ်လက်ကျန်ကို ထားပါ။",
  "reconcile(rows)",
  "pass",
  "seen = set()\nbalances = {}\nfor key, account, amount in rows:\n    if key in seen:\n        continue\n    seen.add(key)\n    balances[account] = balances.get(account, 0) + amount\nreturn [[a, balances[a]] for a in sorted(balances) if balances[a] != 0]",
  'reconcile([(1,"B",3),(1,"B",3),(2,"A",-2)])',
  "[['A', -2], ['B', 3]]",
  [
    "reconcile([])==[]",
    'reconcile([(1,"A",4),(2,"A",-4)])==[]',
    'reconcile([(1,"Z",3),(1,"X",9)])==[["Z",3]]',
  ],
);
