Dưới đây là các khái niệm cơ bản về **regex** (regular expression – biểu thức chính quy):

1. **Regex là gì?**  
   Regex là một chuỗi ký tự đặc biệt dùng để tìm kiếm, kiểm tra, hoặc thay thế các mẫu (pattern) trong chuỗi văn bản.

2. **Ký tự thường**  
   Các ký tự như `a`, `b`, `1`, `A`... sẽ khớp chính xác với ký tự đó trong chuỗi.

3. **Ký tự đặc biệt**

   - `.` : Khớp với bất kỳ ký tự nào (trừ xuống dòng).
   - `\d` : Khớp với một chữ số (0-9).
   - `\w` : Khớp với một ký tự chữ cái, số hoặc gạch dưới.
   - `\s` : Khớp với một ký tự khoảng trắng (space, tab...).
   - `\b` : Khớp với ranh giới từ.
   - `^` : Bắt đầu chuỗi.
   - `$` : Kết thúc chuỗi.

4. **Lặp lại**

   - `*` : Lặp lại 0 hoặc nhiều lần.
   - `+` : Lặp lại 1 hoặc nhiều lần.
   - `?` : Lặp lại 0 hoặc 1 lần.
   - `{n}` : Lặp lại đúng n lần.
   - `{n,}` : Lặp lại ít nhất n lần.
   - `{n,m}` : Lặp lại từ n đến m lần.

5. **Nhóm và lựa chọn**

   - `[abc]` : Khớp với một ký tự bất kỳ trong tập `a`, `b`, `c`.
   - `[^abc]` : Khớp với bất kỳ ký tự nào không phải `a`, `b`, `c`.
   - `(abc)` : Nhóm các ký tự thành một nhóm.
   - `a|b` : Khớp với `a` hoặc `b`.

6. **Escape ký tự**
   - Dùng `\` để thoát các ký tự đặc biệt, ví dụ: `\.` khớp với dấu chấm thực sự.

**Ví dụ:**

- `/\d{3}-\d{3}-\d{4}/` khớp với số điện thoại dạng `123-456-7890`.
- `/^Hello/` khớp với chuỗi bắt đầu bằng "Hello".

Regex rất mạnh mẽ trong kiểm tra, tìm kiếm, và xử lý chuỗi!
