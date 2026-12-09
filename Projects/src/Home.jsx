export default function Home() {
  return (
    <React.Fragment>
      <h1 style={{ color: 'blue', fontFamily: 'Arial', fontSize: '2em' }}>Home</h1>
      <p>
        Welcome to our content index. Head over to{" "}
        <Link to="/chats">/chats</Link> to see our catalog.
      </p>
    </React.Fragment>
  );
}