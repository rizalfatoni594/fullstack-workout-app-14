import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <header>
      <div className='container'>
        <Link>
          <h1>Daily Workout Plan</h1>
        </Link>
      </div>
    </header>
  );
}
