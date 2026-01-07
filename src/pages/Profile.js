import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export default function Profile() {
  return (
    <Stack spacing={1}>
      <h2 style={{ textAlign: 'center' }}>Profile</h2>
      {/* For variant="text", adjust the height via font-size */}
      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
      {/* For other variants, adjust the size with `width` and `height` */}
      <Skeleton variant="circular" width={80} height={80} />
      <Skeleton variant="rectangular"  height={60} />
      <Skeleton variant="rounded"  height={60} />
    </Stack>
  );
}
