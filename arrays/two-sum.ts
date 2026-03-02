function twoSum(nums: number[], target: number): number[] {
    const mp = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        const current = nums[i];
        const complement = target - current;

        if (mp.has(complement)) {
            return [mp.get(complement)!, i];
        }

        mp.set(current, i);
    }

    return [];
}