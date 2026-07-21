package com.ruoyi.common.core.constant;

/**
 * Token的Key常量
 * 
 * @author ruoyi
 */
public class TokenConstants
{
    /**
     * 令牌前缀
     */
    public static final String PREFIX = "Bearer ";

    /**
     * 令牌秘钥
     * HS512算法要求密钥至少512位(64字节)，确保签名验证通过
     */
    public final static String SECRET = "ruoyi-secret-key-20260721-abcdefghijklmnopqrstuvwxyz1234567890";

}
