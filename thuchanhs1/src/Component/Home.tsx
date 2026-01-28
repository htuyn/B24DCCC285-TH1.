import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <h2>Trang chủ</h2>

      <div>
        <Link to="/bai1">Bài 1: Game Random</Link>
      </div>

      <div>
        <Link to="/bai2">Bài 2: Todo List</Link>
      </div>
    </>
  );
};

export default Home;
