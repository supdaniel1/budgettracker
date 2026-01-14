import { Plan, Subscription } from '../types';

export interface FeatureCheck {
  allowed: boolean;
  reason?: string;
  upgradeRequired?: boolean;
  recommendedPlan?: string;
}

export interface FeatureLimits {
  maxWallets: number;
  maxSpaces: number;
  maxGoals: number;
  cloudSync: boolean;
  advancedAnalytics: boolean;
  sharedWallets: boolean;
  gamification: boolean;
  multiCurrency: boolean;
  exportData: boolean;
  customCategories: boolean;
}

class FeatureGatingService {
  getFeatureLimits(plan: Plan, subscription?: Subscription): FeatureLimits {
    const customOverrides = subscription?.custom_overrides || {};
    
    return {
      maxWallets: customOverrides.max_wallets ?? plan.max_wallets,
      maxSpaces: plan.max_spaces,
      maxGoals: plan.max_goals,
      cloudSync: customOverrides.cloud_sync_enabled ?? plan.cloud_sync_enabled,
      advancedAnalytics: plan.features.includes('advanced_analytics'),
      sharedWallets: plan.features.includes('shared_wallets'),
      gamification: plan.features.includes('gamification'),
      multiCurrency: plan.features.includes('multi_currency'),
      exportData: plan.features.includes('export_data'),
      customCategories: plan.features.includes('custom_categories'),
    };
  }

  checkFeature(
    feature: keyof FeatureLimits,
    plan: Plan,
    subscription?: Subscription,
    currentUsage?: number
  ): FeatureCheck {
    const limits = this.getFeatureLimits(plan, subscription);
    const featureValue = limits[feature];

    // For boolean features
    if (typeof featureValue === 'boolean') {
      return {
        allowed: featureValue,
        reason: featureValue ? undefined : `This feature is not available in your ${plan.name} plan`,
        upgradeRequired: !featureValue,
        recommendedPlan: !featureValue ? 'Cloud Pro' : undefined,
      };
    }

    // For numeric limits
    if (typeof featureValue === 'number' && currentUsage !== undefined) {
      const allowed = currentUsage < featureValue;
      return {
        allowed,
        reason: allowed
          ? undefined
          : `You've reached the limit of ${featureValue} ${feature} in your ${plan.name} plan`,
        upgradeRequired: !allowed,
        recommendedPlan: !allowed ? 'Cloud Pro' : undefined,
      };
    }

    return { allowed: true };
  }

  canCreateWallet(plan: Plan, subscription: Subscription, currentWalletCount: number): FeatureCheck {
    return this.checkFeature('maxWallets', plan, subscription, currentWalletCount);
  }

  canCreateSpace(plan: Plan, currentSpaceCount: number): FeatureCheck {
    return this.checkFeature('maxSpaces', plan, undefined, currentSpaceCount);
  }

  canCreateGoal(plan: Plan, currentGoalCount: number): FeatureCheck {
    return this.checkFeature('maxGoals', plan, undefined, currentGoalCount);
  }

  canUseCloudSync(plan: Plan, subscription?: Subscription): FeatureCheck {
    return this.checkFeature('cloudSync', plan, subscription);
  }

  canUseAdvancedAnalytics(plan: Plan): FeatureCheck {
    return this.checkFeature('advancedAnalytics', plan);
  }

  canUseSharedWallets(plan: Plan): FeatureCheck {
    return this.checkFeature('sharedWallets', plan);
  }

  canUseGamification(plan: Plan): FeatureCheck {
    return this.checkFeature('gamification', plan);
  }

  canUseMultiCurrency(plan: Plan): FeatureCheck {
    return this.checkFeature('multiCurrency', plan);
  }

  canExportData(plan: Plan): FeatureCheck {
    return this.checkFeature('exportData', plan);
  }

  canCreateCustomCategories(plan: Plan): FeatureCheck {
    return this.checkFeature('customCategories', plan);
  }

  getRecommendedPlan(currentPlan: Plan, _requiredFeatures: string[]): string | null {
    // Simple upgrade recommendation logic
    if (currentPlan.slug === 'local-lite') {
      return 'cloud-pro';
    }
    return null;
  }
}

export const featureGatingService = new FeatureGatingService();
