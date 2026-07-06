function Todoitem2() {
  let todoName='Buy uncle';
  let todoDate='5/11/2024';
  return <div class="container">
    <div class="row rk-row">
      <div class="col-6">
        {todoName}
      </div>
      <div class="col-4">
          {todoDate}
      </div>
      <div class="col-2">
        <button type="button" class="btn btn-danger rk-button">Delete</button>
      </div>
    </div>
  </div>
}
export default Todoitem2;