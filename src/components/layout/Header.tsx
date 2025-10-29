import { useAuthStore } from '@/stores/authStore';
import { useConfigStore } from '@/stores/configStore';

export function Header() {
  const { username } = useAuthStore();
  const { config } = useConfigStore();

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1 items-center">
          <h2 className="text-lg font-semibold text-gray-900">
            Welcome back, {username}
          </h2>
        </div>
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />
          <div className="flex items-center">
            <span className="text-sm text-gray-500">
              James API: {config.jamesApiUrl}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
