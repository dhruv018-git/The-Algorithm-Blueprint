/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;

    
    const numSet = new Set(nums);
    let maxLen = 0;

    // 2. Set ke har unique number par iterate karo
    for (let num of numSet) {
        
        // 3. Check karo: kya yeh number kisi sequence ka START hai?
        // Agar (num - 1) Set mein nahi hai, tabhi yeh start hai!
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentStreak = 1;

            // 4. Jab tak agla consecutive number milta jaye, count badhate raho
            while (numSet.has(currentNum + 1)) {
                currentNum += 1;
                currentStreak += 1;
            }

            // 5. Ab tak ka sabse bada sequence update karo
            maxLen = Math.max(maxLen, currentStreak);
        }
    }

    return maxLen;
};