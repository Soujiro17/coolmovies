import type { NextPage } from 'next';
import { useRouter } from 'next/router';
// import { MovieDetail } from '../../features/movies';

const MovieDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return <p>test {id}</p>;
};

export default MovieDetailPage;