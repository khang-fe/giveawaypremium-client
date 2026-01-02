import SessionVerifyPage from './[profileId]/page';

export default async function HomePage({ params: { locale } }) {
  console.log('locale:', locale);
  return <SessionVerifyPage />;
}
