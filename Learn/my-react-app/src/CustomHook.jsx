import { FetchedApi } from './Components/FetchedApi';

function CustomHook() {

  return (
    <div style={{ padding: '20px',}}>

      <h1>Posts Fectcher</h1>
      <span>Enter a URL to fetch and display post</span>
      <div style={{ marginTop: '20px', marginBottom: '30px', border: '1px solid gray', padding: '20px', borderRadius: '10px', gap: '30px', display: 'flex', flexDirection: 'column' }}>

        <section>
          <h3>Fetch Posts</h3>
          <p>Enter The Api endpoint URL to fetch posts from</p>
        </section>

        <section style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%' }}>
          <input type="text" value="https://jsonplaceholder.typicode.com/posts"
          style={{width: '80%', padding: '10px', borderRadius: '5px', border: '1px solid gray' }}
          />
          <input type="button" value="Fetch"
          style={{width: '120px', height:'38px', background: 'black', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
          />
        </section>

      </div>
      <FetchedApi />
      

    </div>
  );
}

export default CustomHook;