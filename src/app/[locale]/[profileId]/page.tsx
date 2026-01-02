'use client';
import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { getVerifyEmail } from '@/app/actions/verify/verifyActions';

export default function SessionVerifyPage() {
  const { profileId } = useParams<{ profileId: string }>();
  const code = useSearchParams().get('code');
  const [title, setTitle] = useState('Verifying session...');
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  );

  console.log('env', process.env.NEXT_PUBLIC_API_URL);

  useEffect(() => {
    if (!profileId || !code) return;
    const verifySession = async () => {
      try {
        const res = await getVerifyEmail(code, profileId);
        const data: any = res;

        console.log('Verification response:', data.data);

        switch (data?.data?.code) {
          case '0000':
            setTitle('Verification Successful');
            break;
          case '3002':
            setTitle('Already Verified');
            break;
          case '3003':
            setTitle('Expired or Invalid Link');
            break;
          default:
            setTitle('Verification Failed');
            break;
        }
        setMessage(data?.data?.message || 'An unexpected error occurred.');
        setStatus('success');
      } catch {
        console.error('Error during session verification');
        setStatus('error');
        setMessage('An error occurred during verification.');
      }
    };

    verifySession();
  }, []);

  if (status === 'loading') {
    return (
      <div className="mt-10 container mx-auto text-center">
        <div className="text-center flex flex-col gap-4 justify-between items-center">
          {/* // spin */}
          <div className="w-[32px] h-[32px] flex justify-center items-center">
            <div
              className="mt-0 ml-2 inline-block h-[18px] w-[18px] animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
              role="status"
            ></div>
          </div>

          <div className="text-black">Verifying link...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 container mx-auto text-center">
      {status === 'success' ? (
        <div className="text-center flex flex-col gap-4 justify-between items-center">
          <Image
            src={
              title === 'Verification Successful'
                ? '/images/mail_success.png'
                : '/images/mail_error.png'
            }
            width={48}
            height={48}
            alt="success"
          />
          <span className='font-["roboto-semibold"] text-xl'>{title}</span>
          <div className="text-gray-600">{message}</div>
        </div>
      ) : (
        <div className="text-center flex flex-col gap-4 justify-between items-center">
          <Image
            src={'/images/mail_error.png'}
            width={48}
            height={48}
            alt="error"
          />
          <span className='font-["roboto-semibold"] text-xl'>{title}</span>
          <div className="text-gray-600">{message}</div>
        </div>
      )}
    </div>
  );
}
