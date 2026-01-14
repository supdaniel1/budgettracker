import { useApp } from '../context/AppContext';
import { featureGatingService, FeatureCheck } from '../services/featureGatingService';
import { FeatureLimits } from '../services/featureGatingService';

export const useFeatureCheck = () => {
  const { plan, subscription } = useApp();

  const checkFeature = (
    feature: keyof FeatureLimits,
    currentUsage?: number
  ): FeatureCheck => {
    if (!plan) {
      return {
        allowed: false,
        reason: 'No active plan',
        upgradeRequired: true,
      };
    }

    return featureGatingService.checkFeature(feature, plan, subscription || undefined, currentUsage);
  };

  const canCreateWallet = (currentCount: number): FeatureCheck => {
    if (!plan || !subscription) {
      return { allowed: false, reason: 'No active subscription' };
    }
    return featureGatingService.canCreateWallet(plan, subscription, currentCount);
  };

  const canCreateSpace = (currentCount: number): FeatureCheck => {
    if (!plan) {
      return { allowed: false, reason: 'No active plan' };
    }
    return featureGatingService.canCreateSpace(plan, currentCount);
  };

  const canCreateGoal = (currentCount: number): FeatureCheck => {
    if (!plan) {
      return { allowed: false, reason: 'No active plan' };
    }
    return featureGatingService.canCreateGoal(plan, currentCount);
  };

  const canUseCloudSync = (): FeatureCheck => {
    if (!plan) {
      return { allowed: false, reason: 'No active plan' };
    }
    return featureGatingService.canUseCloudSync(plan, subscription || undefined);
  };

  const getFeatureLimits = (): FeatureLimits | null => {
    if (!plan) return null;
    return featureGatingService.getFeatureLimits(plan, subscription || undefined);
  };

  return {
    checkFeature,
    canCreateWallet,
    canCreateSpace,
    canCreateGoal,
    canUseCloudSync,
    getFeatureLimits,
    canUseAdvancedAnalytics: () => plan ? featureGatingService.canUseAdvancedAnalytics(plan) : { allowed: false },
    canUseSharedWallets: () => plan ? featureGatingService.canUseSharedWallets(plan) : { allowed: false },
    canUseGamification: () => plan ? featureGatingService.canUseGamification(plan) : { allowed: false },
  };
};
