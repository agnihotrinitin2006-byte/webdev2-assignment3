function StudentRow({ student, updateScore }) {
  const handleChange = (e) => {
    updateScore(student.id, e.target.value);
  };

  const status = student.score >= 40 ? "Pass" : "Fail";

  return (
    <tr className={status === "Pass" ? "pass" : "fail"}>
      <td>{student.name}</td>
      <td>
        <input
          type="number"
          value={student.score}
          onChange={handleChange}
        />
      </td>
      <td>{status}</td>
    </tr>
  );
}

export default StudentRow;